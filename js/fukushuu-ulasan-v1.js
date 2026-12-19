// Review stays in this tab. No storage, network requests or score changes.
window.jnlcReview = function (questions, answers, notes) {
    const result = document.getElementById('result');
    if (result.querySelector('#review-open')) return;
    const open = document.createElement('button');
    open.id = 'review-open';
    open.type = 'button';
    open.textContent = 'Lihat pembahasan';
    open.style.cssText = 'background:#085e60;color:white;border:0;padding:14px 18px;border-radius:12px;font:bold 16px system-ui;cursor:pointer;width:100%;margin:16px 0 0';
    (result.firstElementChild || result).append(open);
    const host = document.createElement('div');
    document.body.append(host);
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
    <style>
      * {box-sizing:border-box}
      dialog {color:#162f43;background:#fff;font:16px/1.55 system-ui,sans-serif;padding:0;width:min(730px,96vw);height:min(860px,94vh);height:min(860px,94dvh);max-width:96vw;max-height:96%;border:none;border-radius:18px;overflow:hidden}
      dialog[open]{display:flex;flex-direction:column}
      dialog::backdrop{background:#0c2036bb}
      header,footer,.tools,.line {display:flex;align-items:center;justify-content:space-between;gap:8px}
      header,footer,.tools {padding:12px 18px}
      header{background:#10374a;color:white}
      header strong{font-size:18px}
      header small{display:block;font-size:12px;color:#a9e5dd}
      button,select{font:600 14px system-ui;color:#10374a;background:#eff5f8;border:1px solid #dbe6ec;border-radius:10px;min-height:42px;padding:8px 12px;cursor:pointer;max-width:100%}
      button:disabled{opacity:.45;cursor:default}
      select{min-width:0;padding:6px}
      #filter{flex:1}
      main{flex:1;overflow:auto;overscroll-behavior:contain;padding:4px 18px 24px;overflow-wrap:anywhere}
      footer{border-top:1px solid #e0e9ee}
      #next{color:white;background:#085e60;border-color:#085e60}
      .line,footer span{font-size:13px;font-weight:700;color:#486078}
      .jp{font:18px/1.95 "Yu Gothic","Noto Sans JP",sans-serif;white-space:pre-line}
      rt{font-size:.57em}
      p{margin:8px 0 14px}
      details{margin:12px 0;background:#f4f7fa;padding:10px;border-radius:10px}
      summary{cursor:pointer;font-weight:600;font-size:14px}
      .passage{overflow:auto;max-height:42vh}
      .passage div,.passage span,.passage table{max-width:100%}
      .answer,.note{padding:10px 14px;border-radius:10px;margin:9px 0;background:#f1f5f9;border-left:4px solid #8fa5b7}
      .good{background:#e5f7ef;color:#0a5947;border-color:#149374}
      .bad{background:#fff0eb;color:#933722;border-color:#d56448}
      .warn{background:#fff6d9;color:#774500;border-color:#d69218}
      b{display:block;font-size:13px;margin-bottom:4px}
      .note{margin-top:16px;background:#eef6ff;border-color:#437fba}
      .note.warn{background:#fff6d9;border-color:#d69218}
      @media(max-width:430px){header,footer,.tools{padding:10px 12px}main{padding:4px 12px 18px}button{padding:6px 9px;font-size:13px}select{font-size:13px}.jp{font-size:17px}}
    </style>
    <dialog lang="id" aria-label="Pembahasan Fukushuu">
      <header><div><small>FUKUSHUU</small><strong>Pembahasan siswa</strong></div><button id="close">Tutup</button></header>
      <div class="tools"><select id="filter" aria-label="Saring jawaban"></select><select id="jump" aria-label="Nomor soal"></select></div>
      <main tabindex="0"></main>
      <footer><button id="prev">‹ Sebelumnya</button><span aria-live="polite"></span><button id="next">Berikutnya ›</button></footer>
    </dialog>`;
    const get = s => root.querySelector(s);
    const dialog = get('dialog'), main = get('main'), filter = get('#filter'), jump = get('#jump');
    const all = questions.map((_,i)=>i);
    const right = i => answers[i] === questions[i].answer;
    const empty = i => answers[i] == null;
    const sets = [
      ['Semua soal',all],
      ['Salah & kosong',all.filter(i=>!right(i))],
      ['Belum dijawab',all.filter(empty)],
      ['Benar',all.filter(right)],
      ['Catatan soal',all.filter(i=>notes[i][1].startsWith('!'))]
    ];
    sets.forEach(([label,list],i)=>{
      if (list.length) filter.add(new Option(label+' ('+list.length+')',i));
    });
    function add(parent,tag,css,value) {
      const el = document.createElement(tag);
      el.className = css;
      if (value != null) el.textContent = value;
      parent.append(el);
      return el;
    }
    // Only render the formatting used by the question bank. Never inject student text.
    function japanese(parent,html) {
      const t = document.createElement('template');
      t.innerHTML = html;
      for (const el of t.content.querySelectorAll('*')) {
        if (!/^(RUBY|RT|RP|B|U|I|EM|STRONG|BR|DIV|P|SPAN|TABLE|TBODY|THEAD|TR|TH|TD|UL|OL|LI)$/.test(el.tagName)) {
          el.replaceWith(...el.childNodes);
        } else {
          for (const attr of [...el.attributes]) if (!['colspan','rowspan'].includes(attr.name)) el.removeAttribute(attr.name);
        }
      }
      const box = add(parent,'div','jp');
      box.lang='ja';
      box.append(t.content);
    }
    let list, pos;
    function render(n) {
      pos = n;
      const i = list[pos], q = questions[i], [translation,explanation,source] = notes[i];
      const warn = explanation.startsWith('!');
      jump.value = String(n);
      get('#prev').disabled = pos === 0;
      get('#next').disabled = pos === list.length-1;
      get('footer span').textContent = (pos+1)+' / '+list.length;
      main.replaceChildren();
      const line = add(main,'div','line');
      add(line,'span','','Soal '+(i+1)+' dari '+questions.length);
      add(line,'span','',empty(i)?'Belum dijawab':warn?(right(i)?'Sesuai kunci awal':'Berbeda dari kunci awal'):right(i)?'Benar':'Salah');
      let question = q.fullText || q.text;
      let passage = source ? questions[source-1].passage || questions[source-1].instruction : '';
      if (question.includes('質問：')) {
        passage = questions[source-1].text.split('質問：')[0];
        question = question.split('質問：')[1];
      } else if (question.includes('【問題】')) {
        [passage,question] = question.split('【問題】');
      }
      if (passage) {
        const details = add(main,'details','');
        add(details,'summary','','Bacaan atau petunjuk soal');
        japanese(add(details,'div','passage'),passage);
      }
      japanese(main,question);
      add(main,'b','',translation.match(/[ぁ-ヿ一-龯]/)?'Terjemahan bahasa Jepang':'Arti soal dalam bahasa Indonesia');
      add(main,'p','',translation);
      function answer(label,index,css) {
        const row = add(main,'div','answer '+css);
        add(row,'b','',label);
        if (index == null) add(row,'span','','Tidak ada pilihan');
        else japanese(row,(index+1)+'. '+q.options[index]);
      }
      answer(right(i)?'Jawabanmu · sesuai kunci':'Jawabanmu',answers[i],empty(i)?'':warn?'warn':right(i)?'good':'bad');
      if (!right(i)) answer(warn?'Kunci penilaian awal':'Jawaban benar',q.answer,warn?'warn':'good');
      const note = add(main,'div','note'+(warn?' warn':''));
      add(note,'b','',warn?'Catatan soal · nilai mengikuti kunci awal':'Penjelasan singkat');
      add(note,'div','',explanation.replace(/^!/, ''));
      const more = add(main,'details','');
      add(more,'summary','','Semua pilihan jawaban');
      q.options.forEach((o,k)=>japanese(more,(k+1)+'. '+o));
      main.scrollTop=0;
    }
    filter.onchange = () => {
      list = sets[Number(filter.value)][1];
      jump.replaceChildren();
      list.forEach((i,k)=>jump.add(new Option('Soal '+(i+1),k)));
      render(0);
    };
    jump.onchange = () => render(Number(jump.value));
    get('#prev').onclick = () => render(pos-1);
    get('#next').onclick = () => render(pos+1);
    get('#close').onclick = () => dialog.close();
    open.onclick = () => {
      if (!list) filter.onchange();
      dialog.showModal();
      get("#close").focus();
    };
    requestAnimationFrame(()=>result.scrollIntoView({block:'start'}));
};
