/**
 * Phase 2 helper - writes the REAL execution results into the Excel file.
 *
 *   1. Run the tests            ->  npm test          (creates reports/results.json)
 *   2. Update the Excel sheet   ->  npm run update-excel
 *
 * Reads : reports/results.json           (Playwright JSON reporter output)
 *         test-cases/Test_Cases.xlsx     (Phase 1 sheet, Actual Result/Status/Remarks blank)
 * Writes: test-cases/Test_Cases_Executed.xlsx  (Actual Result, Status, Remarks filled in)
 *
 * Test cases are matched by the ID at the start of each test title, e.g. "TC_01_Login_Valid: ...".
 */
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const ROOT = path.resolve(__dirname, '..');
const RESULTS_FILE = path.join(ROOT, 'reports', 'results.json');
const TEMPLATE_FILE = path.join(ROOT, 'test-cases', 'Test_Cases.xlsx');
const OUTPUT_FILE = path.join(ROOT, 'test-cases', 'Test_Cases_Executed.xlsx');

const stripAnsi = (s) => String(s || '').replace(/\u001b\[[0-9;]*m/g, '');

/** Collects every test result from the (nested) Playwright JSON report. */
function collectTests(suite, out) {
  for (const spec of suite.specs || []) {
    const match = /^(TC_\d{2}_[A-Za-z0-9_]+)/.exec(spec.title);
    if (!match) continue;
    for (const t of spec.tests || []) {
      const attempts = t.results || [];
      const last = attempts[attempts.length - 1] || {};
      const err = last.error || (last.errors && last.errors[0]) || null;
      const observed = (t.annotations || []).find((a) => a.type === 'observed');
      out.push({
        id: match[1],
        project: t.projectName || 'default',
        outcome: t.status, // expected | unexpected | flaky | skipped
        attempts: attempts.length,
        seconds: ((last.duration || 0) / 1000).toFixed(1),
        error: err ? stripAnsi(err.message) : '',
        observed: observed ? observed.description : '',
      });
    }
  }
  for (const child of suite.suites || []) collectTests(child, out);
}

function shortError(message) {
  const lines = stripAnsi(message)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((l) => !/^at\s/.test(l) && !/^Call log:?$/i.test(l));
  const text = lines.slice(0, 5).join(' | ');
  return text.length > 450 ? text.slice(0, 447) + '...' : text;
}

async function main() {
  if (!fs.existsSync(RESULTS_FILE)) {
    console.error('reports/results.json not found. Run the tests first:  npm test');
    process.exit(1);
  }
  if (!fs.existsSync(TEMPLATE_FILE)) {
    console.error('test-cases/Test_Cases.xlsx not found.');
    process.exit(1);
  }

  const report = JSON.parse(fs.readFileSync(RESULTS_FILE, 'utf8'));
  const all = [];
  for (const s of report.suites || []) collectTests(s, all);

  const byId = new Map();
  for (const r of all) {
    if (!byId.has(r.id)) byId.set(r.id, []);
    byId.get(r.id).push(r);
  }

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(TEMPLATE_FILE);
  const ws = wb.getWorksheet('Test Cases');

  const col = {};
  ws.getRow(1).eachCell((cell, n) => (col[String(cell.value).trim()] = n));
  for (const name of ['Test Case ID', 'Expected Result', 'Actual Result', 'Status', 'Remarks']) {
    if (!col[name]) throw new Error(`Column "${name}" not found in the Excel sheet.`);
  }

  let pass = 0, fail = 0, notRun = 0;
  const summary = [];

  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const id = String(row.getCell(col['Test Case ID']).value || '').trim();
    if (!id) return;
    const results = byId.get(id);

    if (!results || results.every((r) => r.outcome === 'skipped')) {
      row.getCell(col['Actual Result']).value = '';
      row.getCell(col['Status']).value = '';
      row.getCell(col['Remarks']).value = 'Not executed (no result found in reports/results.json).';
      notRun++;
      summary.push([id, 'NOT RUN', '-']);
      return;
    }

    const ran = results.filter((r) => r.outcome !== 'skipped');
    const failed = ran.filter((r) => r.outcome === 'unexpected');
    const flaky = ran.filter((r) => r.outcome === 'flaky');
    const passed = failed.length === 0;
    const browsers = ran.map((r) => r.project).join(', ');
    const observed = ran.map((r) => r.observed).find(Boolean) || '';
    const expected = String(row.getCell(col['Expected Result']).value || '');

    let actual, remarks;
    if (passed) {
      actual = `As expected - the automated checks confirmed the expected result. ${observed}`.trim();
      remarks = `Passed in ${browsers} (${ran.map((r) => r.seconds + 's').join(', ')}).`;
      if (flaky.length) remarks += ` Passed only after a retry in: ${flaky.map((r) => r.project).join(', ')}.`;
      pass++;
    } else {
      const f = failed[0];
      actual = `Did not match the expected result. ${shortError(f.error)} ${f.observed}`.trim();
      remarks = `Failed in ${failed.map((r) => r.project).join(', ')} after ${f.attempts} attempt(s). ` +
        'Screenshot/trace are in reports/html (npm run report).';
      fail++;
    }

    row.getCell(col['Actual Result']).value = actual;
    row.getCell(col['Status']).value = passed ? 'Pass' : 'Fail';
    row.getCell(col['Remarks']).value = remarks;
    summary.push([id, passed ? 'Pass' : 'Fail', browsers]);
  });

  try {
    await wb.xlsx.writeFile(OUTPUT_FILE);
  } catch (e) {
    if (e.code === 'EBUSY' || e.code === 'EPERM') {
      console.error('Cannot write the Excel file - close Test_Cases_Executed.xlsx in Excel and run again.');
      process.exit(1);
    }
    throw e;
  }

  console.table(summary.map(([id, status, browsers]) => ({ 'Test Case': id, Status: status, Browsers: browsers })));
  console.log(`Passed: ${pass}  Failed: ${fail}  Not executed: ${notRun}`);
  console.log(`Excel updated: ${path.relative(ROOT, OUTPUT_FILE)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
