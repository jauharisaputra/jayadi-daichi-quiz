const COUNT_BAB26 = 73;
const LIMIT_BAB26 = 90 * 60 * 1000;
const ANSWERS_BAB26 = 9;
const GRADES_BAB26 = ANSWERS_BAB26 + COUNT_BAB26;
const RAPOR_BAB26 = 'https://script.google.com/macros/s/AKfycbzeCPj_cxKQuxZnZKV-r9MuaSobS7zHb5ypyLpB56WLS2V9_VWpebROziZ2ik48-zJH/exec';

function doGet() {
  try {
    getKeyBab26_();
    sheetBab26_();
    return jsonBab26_({ ok: true, exercise: 'bab26' });
  } catch (_) {
    return jsonBab26_({ ok: false, message: 'Latihan sedang disiapkan.' });
  }
}

function doPost(e) {
  const received = Date.now();
  let lock;
  try {
    const input = readBab26_(e);
    const student = input.action === 'start' ? authenticateBab26_(input) : null;
    lock = LockService.getScriptLock();
    lock.waitLock(8000);
    const sheet = sheetBab26_();
    const lookupColumn = student ? 1 : 4;
    const id = student ? 'NIS ' + student.nis : String(input.token || '');
    if (!student && !/^b26-[0-9a-f-]{36}$/.test(id)) {
      return jsonBab26_({ ok: false, message: 'Sesi tidak valid. Masuk kembali.' });
    }
    const last = sheet.getLastRow();
    const match = last > 1
      ? sheet.getRange(2, lookupColumn, last - 1, 1).createTextFinder(id).matchEntireCell(true).findNext()
      : null;
    if (!match && !student) {
      return jsonBab26_({ ok: false, message: 'Sesi tidak ditemukan. Masuk kembali.' });
    }
    if (!match) {
      getKeyBab26_();
      const started = Date.now();
      const row = [id, safeBab26_(student.name), safeBab26_(student.className),
        'b26-' + Utilities.getUuid(), new Date(started), new Date(started + LIMIT_BAB26)];
      sheet.appendRow(row);
      SpreadsheetApp.flush();
      return jsonBab26_(stateBab26_(row));
    }
    const rowNumber = match.getRow();
    const row = sheet.getRange(rowNumber, 1, 1, GRADES_BAB26 + COUNT_BAB26).getValues()[0];
    if (input.action !== 'submit' || row[6] || received >= new Date(row[5]).getTime()) {
      return jsonBab26_(stateBab26_(row));
    }
    const answers = validateAnswersBab26_(input.answers);
    const grades = markBab26_(answers, getKeyBab26_());
    const range = columnBab26_(GRADES_BAB26 + 1) + rowNumber + ':' +
      columnBab26_(GRADES_BAB26 + COUNT_BAB26) + rowNumber;
    const accuracy = '=IF(COUNT(' + range + ')<73,"",ROUND(100*SUM(' + range + ')/73,2))';
    const score = '=IF(COUNT(' + range + ')<73,"",ROUND(80+20*SUM(' + range + ')/73,2))';
    sheet.getRange(rowNumber, 7, 1, 3 + COUNT_BAB26 * 2).setValues([[
      new Date(received), accuracy, score, ...answers.map(safeBab26_), ...grades
    ]]);
    SpreadsheetApp.flush();
    row[6] = new Date(received);
    return jsonBab26_(stateBab26_(row.slice(0, GRADES_BAB26).concat(grades)));
  } catch (err) {
    // Keep request contents, credentials and answer keys out of error responses.
    return jsonBab26_({ ok: false, message: err.userMessage || 'Sistem belum bisa memproses. Silakan coba lagi.' });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}

function readBab26_(e) {
  const body = e && e.postData && e.postData.contents;
  if (!body || body.length > 90000) throw new Error('Invalid payload');
  const input = JSON.parse(body);
  if (!input || !['start', 'status', 'submit'].includes(input.action)) throw new Error('Invalid action');
  return input;
}

function authenticateBab26_(input) {
  if (typeof input.nis !== 'string' || typeof input.kode !== 'string') {
    throw userErrorBab26_('Isi NIS dan Kode Akses.');
  }
  const nis = input.nis.trim();
  const kode = input.kode.toUpperCase().replace(/\s+/g, '');
  if (!nis || !kode || nis.length > 64 || kode.length > 32) {
    throw userErrorBab26_('Isi NIS dan Kode Akses yang valid.');
  }
  const query = '?action=student&level=N4&nis=' + encodeURIComponent(nis) + '&kode=' + encodeURIComponent(kode);
  const response = UrlFetchApp.fetch(RAPOR_BAB26 + query, { muteHttpExceptions: true });
  if (response.getResponseCode() !== 200) throw new Error('Rapor unavailable');
  const data = JSON.parse(response.getContentText());
  const students = Array.isArray(data.students) ? data.students : [];
  const student = data.ok && students.find(entry => String(entry.nis).trim().toUpperCase() === nis.toUpperCase());
  if (!student) throw userErrorBab26_('NIS atau Kode Akses tidak cocok untuk Rapor N4.');
  return { nis: String(student.nis).trim(), name: student.nama || '', className: student.kelas || student.tab || '' };
}

function validateAnswersBab26_(answers) {
  if (!Array.isArray(answers) || answers.length !== COUNT_BAB26 ||
      !answers.every(answer => typeof answer === 'string' && answer.length <= 500)) {
    throw userErrorBab26_('Format jawaban tidak valid.');
  }
  const trimmed = answers.map(answer => answer.trim());
  if (!trimmed.some(answer => normalizeBab26_(answer))) {
    throw userErrorBab26_('Isi setidaknya satu jawaban sebelum mengirim.');
  }
  return trimmed;
}

function normalizeBab26_(answer) {
  return answer.normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, char => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/時(?=[、。])/g, 'とき')
    .replace(/[\p{White_Space}\p{P}\u200B\uFEFF]/gu, '');
}

function getKeyBab26_() {
  const stored = PropertiesService.getScriptProperties().getProperty('BAB26_KEYS');
  const raw = stored && stored.includes('§') ? stored.replace(/§/g, '\n').replace(/~/g, '\t') : stored;
  if (!raw) throw new Error('Missing keys');
  const rows = raw.trim().split(/\r?\n/).filter(line => /^\d+\t/.test(line));
  const key = rows.map((line, i) => {
    const [id, mode, aliases] = line.split('\t');
    if (Number(id) !== i + 1 || !['A', 'R'].includes(mode) || !aliases) throw new Error('Invalid key');
    return { manual: mode === 'R', aliases: aliases.split('|').map(normalizeBab26_) };
  });
  if (key.length !== COUNT_BAB26) throw new Error('Incomplete key');
  return key;
}

function markBab26_(answers, key) {
  return key.map((item, index) => {
    const answer = normalizeBab26_(answers[index]);
    if (!answer) return 0;
    if (item.aliases.includes(answer)) return 1;
    return item.manual ? 'Periksa' : 0;
  });
}

function stateBab26_(row) {
  const serverNow = Date.now();
  const deadline = new Date(row[5]).getTime();
  if (!row[6]) return { ok: true, token: row[3], serverNow, deadline, status: serverNow >= deadline ? 'expired' : 'active' };
  const grades = row.slice(GRADES_BAB26);
  const correct = grades.filter(grade => grade === 1).length;
  const pending = grades.filter(grade => grade !== 0 && grade !== 1).length;
  const accuracy = Math.round(10000 * correct / COUNT_BAB26) / 100;
  return { ok: true, status: 'submitted', token: row[3], correct, pending,
    accuracy: pending ? null : accuracy,
    score: pending ? null : Math.round(8000 + 2000 * correct / COUNT_BAB26) / 100 };
}

function columnBab26_(index) {
  let label = '';
  for (let n = index; n > 0; n = Math.floor((n - 1) / 26)) {
    label = String.fromCharCode(65 + (n - 1) % 26) + label;
  }
  return label;
}

function safeBab26_(value) {
  return /^[=+\-@'\t\r\n]/.test(String(value)) ? "'" + value : String(value);
}

function userErrorBab26_(message) {
  const error = new Error(message);
  error.userMessage = message;
  return error;
}

function jsonBab26_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function sheetBab26_() {
  const id = PropertiesService.getScriptProperties().getProperty('BAB26_SHEET_ID');
  if (!id) throw new Error('Missing sheet ID');
  const sheet = SpreadsheetApp.openById(id).getSheetByName('Tugas Harian Bab 26');
  if (!sheet) throw new Error('Missing result sheet');
  return sheet;
}

// Run once from the editor after setting BAB26_KEYS. Creates a private gradebook.
function setupBab26() {
  getKeyBab26_();
  const properties = PropertiesService.getScriptProperties();
  if (properties.getProperty('BAB26_SHEET_ID')) return sheetBab26_().getParent().getUrl();
  const spreadsheet = SpreadsheetApp.create('JNLC · Nilai Tugas Harian Bab 26', 1000, GRADES_BAB26 + COUNT_BAB26);
  spreadsheet.setSpreadsheetTimeZone('Asia/Jakarta');
  const sheet = spreadsheet.getSheets()[0].setName('Tugas Harian Bab 26');
  const numbers = Array.from({ length: COUNT_BAB26 }, (_, i) => i + 1);
  const headers = ['NIS', 'Nama', 'Kelas', 'Token sesi', 'Mulai', 'Batas waktu', 'Submit',
    'Ketepatan (%)', 'Nilai tugas', ...numbers.map(i => 'Jawaban ' + i), ...numbers.map(i => 'Periksa ' + i)];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground('#def1ed');
  sheet.getRange('E:G').setNumberFormat('dd/MM/yyyy HH:mm:ss');
  sheet.getRange('H:I').setNumberFormat('0.00');
  const reviewCell = columnBab26_(GRADES_BAB26 + 1) + '2';
  const validMark = '=OR(' + reviewCell + '="Periksa",AND(ISNUMBER(' + reviewCell +
    '),OR(' + reviewCell + '=0,' + reviewCell + '=1)))';
  const validation = SpreadsheetApp.newDataValidation().requireFormulaSatisfied(validMark)
    .setAllowInvalid(false).setHelpText('Masukkan 1 jika benar atau 0 jika salah.').build();
  sheet.getRange(2, GRADES_BAB26 + 1, sheet.getMaxRows() - 1, COUNT_BAB26).setDataValidation(validation);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(3);
  sheet.hideColumns(4);
  properties.setProperty('BAB26_SHEET_ID', spreadsheet.getId());
  console.log(spreadsheet.getUrl());
  return spreadsheet.getUrl();
}
