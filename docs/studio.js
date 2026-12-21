"use strict";
const paletteNames = ['青屿', '落霞', '晴空'];
const palettes = [
    ['#d2f3e6', '#fffae5', '#ffc077', '#064b46', '#9edace', '#68beaf', '#33a698', '#087f78', '#035658'],
    ['#ffdbc3', '#fff2d5', '#fc9570', '#772e2b', '#fcc9a0', '#f5a081', '#dc7267', '#b74f52', '#74323e'],
    ['#cfe5fc', '#fef7e6', '#ffc880', '#163758', '#a3ccee', '#78b6df', '#498fcb', '#266ba5', '#173f79'],
];
const formats = ['竖版海报 · 3:4', '方形配图 · 1:1', '竖屏封面 · 9:16'];
const heights = [1440, 1080, 1920];
const sail = new Image();
sail.src = 'assets/sail.png';
const grain = document.createElement('canvas');
grain.width = grain.height = 240;
const noise = grain.getContext('2d');
const pixels = noise.createImageData(240, 240);
let seed = 149;
for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const v = seed % 256;
    pixels.data.set([v, v, v, 19], i);
}
noise.putImageData(pixels, 0, 0);
function drawPoster(canvas, draft, width = 1080) {
    const h = heights[draft.format], colors = palettes[draft.palette];
    canvas.width = width;
    canvas.height = (width * h) / 1080;
    const c = canvas.getContext('2d');
    c.scale(width / 1080, width / 1080);
    const sky = c.createLinearGradient(0, 0, 0, h * 0.7);
    sky.addColorStop(0, colors[0]);
    sky.addColorStop(1, colors[1]);
    c.fillStyle = sky;
    c.fillRect(0, 0, 1080, h);
    const square = draft.format === 1, tall = draft.format === 2;
    const baseline = h * 0.78;
    const f = square ? 0.82 : tall ? 1.16 : 1;
    function circle(x, y, r, color) {
        c.fillStyle = color;
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
    }
    const font = 'system-ui,"PingFang SC","Microsoft YaHei",sans-serif';
    function textLine(t, x, y, size, color, weight = 600, max = 940) {
        c.fillStyle = color;
        c.font = weight + ' ' + size + 'px ' + font;
        c.fillText(t, x, y, max);
    }
    if (draft.sun) {
        circle(848, h * 0.267, 111 * f, colors[2]);
        c.save();
        c.strokeStyle = '#fff9';
        c.lineWidth = 3;
        c.beginPath();
        c.arc(848, h * 0.267, 128 * f, -0.6, 3.7);
        c.stroke();
        c.restore();
    }
    if (draft.birds) {
        c.save();
        c.strokeStyle = colors[3];
        c.lineCap = 'round';
        for (const [x, y, s] of [
            [726, 0.34, 1],
            [800, 0.385, 0.68],
            [917, 0.36, 0.49],
        ]) {
            c.lineWidth = 6 * s;
            c.beginPath();
            c.moveTo(x - 32 * s, h * y - 5 * s);
            c.quadraticCurveTo(x - 10 * s, h * y - 8 * s, x, h * y + 9 * s);
            c.quadraticCurveTo(x + 4 * s, h * y - 13 * s, x + 30 * s, h * y - 19 * s);
            c.stroke();
        }
        c.restore();
    }
    c.save();
    c.fillStyle = colors[3];
    for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.ellipse(80 + i * 13, 81, 5, 13 + i * 4, 0.43, 0, Math.PI * 2);
        c.fill();
    }
    c.restore();
    textLine('屿见课堂', 127, 94, 32, colors[3], 650);
    textLine(draft.type + '   /   01', 795, 92, 24, colors[3], 550, 207);
    const lines = draft.headline.split('\n').filter(Boolean);
    if (!lines.length)
        lines.push('');
    const size = (lines.length === 1 ? 106 : 117) * Math.min(1, f);
    lines
        .slice(0, 2)
        .forEach((l, i) => textLine(l, 66, 92 + f * 73 + size * 0.9 + i * size * 1.08, size, colors[3], 850, draft.sun ? 610 : 925));
    textLine(draft.caption, 73, 92 + f * 145 + size * 0.9 + (lines.length - 1) * size * 1.08, 31 * f, colors[3], 500, 620);
    function layer(d, color, shine = false) {
        c.save();
        c.translate(0, baseline);
        c.scale(1, f);
        const path = new Path2D(d + ' L1150 960 H-60 Z');
        c.shadowColor = '#0b405626';
        c.shadowOffsetY = -6;
        c.shadowBlur = 21;
        c.fillStyle = color;
        c.fill(path);
        c.shadowColor = 'transparent';
        if (shine) {
            c.strokeStyle = '#ffffffaa';
            c.lineWidth = 4;
            c.stroke(path);
        }
        c.restore();
    }
    layer('M-40 -348 Q140 -403 332 -288 T721 -239 Q915 -331 1120 -399', colors[4]);
    layer('M-30 -253 C370 -412 430 -38 750 -172 Q1030 -273 1130 -261', colors[5], true);
    layer('M-40 -132 C196 -257 396 -82 614 -91 S880 -235 1140 -176', colors[6], true);
    c.save();
    c.translate(0, baseline);
    c.scale(1, f);
    c.strokeStyle = '#ffffff6b';
    c.lineWidth = 3;
    for (let j = 0; j < 7; j++) {
        c.beginPath();
        c.moveTo(-25, -90 + j * 15);
        c.bezierCurveTo(172, -225 + j * 18, 352, -4 + j * 11, 618, -61 + j * 9);
        c.stroke();
    }
    c.restore();
    if (sail.naturalWidth) {
        const w = ((tall ? 655 : square ? 450 : 580) * draft.scale) / 100;
        const boatH = (w * sail.naturalHeight) / sail.naturalWidth;
        c.save();
        c.shadowColor = '#153f4933';
        c.shadowOffsetY = 14;
        c.shadowBlur = 19;
        c.drawImage(sail, 668 - w / 2, baseline + 30 - boatH, w, boatH);
        c.restore();
    }
    layer('M-40 16 C170 -138 450 83 686 -9 C850 -70 975 -61 1150 -16', colors[7], true);
    layer('M-40 103 C221 -32 439 245 824 80 Q964 23 1130 55', colors[8], true);
    c.save();
    c.strokeStyle = '#ffffff40';
    c.lineWidth = 2;
    for (let j = 0; j < 6; j++) {
        c.beginPath();
        c.moveTo(-30, baseline + (145 + j * 16) * f);
        c.bezierCurveTo(246, baseline + (-30 + j * 17) * f, 578, baseline + (346 + j * 18) * f, 1110, baseline + (110 + j * 16) * f);
        c.stroke();
    }
    c.restore();
    c.fillStyle = c.createPattern(grain, 'repeat');
    c.fillRect(0, 0, 1080, h);
    textLine('FINPILOT   /   STUDIO', 72, h - 56, 22, '#fff', 650);
    textLine('虚构素材  ·  仅作演示', 786, h - 56, 23, '#fff', 500, 226);
}
const glyphs = {
    brief: 'M5 4H19V21H5ZM9 2H15V6H9ZM9 11H15M9 15H13',
    copy: 'M4 19L5 14L17 2L22 7L10 19L4 20ZM14 6L18 10M14 21H21',
    paint: 'M3 5Q3 3 5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19ZM3 17L9 11L14 16L17 13L21 17M17 8a2 2 0 1 0-4 0a2 2 0 1 0 4 0',
    film: 'M3 4H21V20H3ZM7 4V20M17 4V20M3 9H7M3 15H7M17 9H21M17 15H21',
    review: 'M12 2L21 6V11C21 16 17 20 12 22C7 20 3 16 3 11V6ZM8 12L11 15L16 9',
    box: 'M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22M8 4.5L17 9.5',
    history: 'M3 5V10H8M3 10a9 9 0 1 1 2 8M12 7V12L16 14',
    download: 'M12 2V15M7 10L12 15L17 10M4 15V21H20V15',
    next: 'M4 12H20M14 6L20 12L14 18',
    chevron: 'M9 6L15 12L9 18',
    info: 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 11V17M12 7V7.3',
    close: 'M6 6L18 18M6 18L18 6',
    compare: 'M12 2V22M8 5H3V19H8M16 5H21V19H16',
    lock: 'M6 10H18Q20 10 20 12V19Q20 21 18 21H6Q4 21 4 19V12Q4 10 6 10M7 10V7A5 5 0 0 1 17 7V10M12 14V17',
    check: 'M4 12L9 17L20 6',
    reset: 'M4 4V10H10M4 10A8.5 8.5 0 1 1 5 17',
    save: 'M4 3H17L21 7V21H3V3ZM8 3V9H16V3M7 21V14H17V21',
    tune: 'M3 7H6M10 7H21M3 17H14M18 17H21M6 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    spark: 'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1V8M15.5 4.5H22.5',
    plus: 'M12 4V20M4 12H20',
    prev: 'M20 12H4M10 6L4 12L10 18',
};
function icon(name) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" class="ico"><path d="' + glyphs[name] + '"/></svg>';
}
const steps = ['活动简报', '营销文案', '视觉创作', '视频分镜', '内容审核', '素材交付'];
const stepIcons = ['brief', 'copy', 'paint', 'film', 'review', 'box'];
const element = (id) => document.getElementById(id);
const main = element('main'), modal = element('modal');
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const storageKey = 'finpilotStudio1';
const copyDraft = (d) => ({ ...d, story: [...d.story] });
function createStory(d) {
    return [
        '片头出现「' + d.headline.replaceAll('\n', '，') + '」，交代本期主题。',
        '展示「' + d.caption + '」。配音读出「' + d.copy + '」',
        '帆船驶向远处，落版「' + d.name + '」，提示查看活动资料。',
    ];
}
function example() {
    const draft = {
        name: '夏日投教计划',
        type: '基金投教',
        audience: '初次接触基金的读者',
        message: '认识风险等级，学习阅读产品资料',
        source: '屿见课堂 · 第一期课程提纲（虚构）\n本期认识风险等级，练习阅读产品资料，提供一份课后阅读清单。',
        headline: '读懂风险\n从容启航',
        caption: '给新手的第一堂基金课',
        copy: '第一次打开产品资料，应该从哪里读起？来屿见课堂，认识风险等级，带走一份阅读清单。',
        palette: 0,
        scale: 94,
        sun: true,
        birds: true,
        format: 0,
        story: [],
    };
    draft.story = createStory(draft);
    const first = { ...copyDraft(draft), palette: 2, birds: false };
    return {
        draft,
        approved: false,
        versions: [
            { id: 1, label: '初始方案', data: first },
            { id: 2, label: '调整背景与飞鸟', data: copyDraft(draft) },
        ],
    };
}
function loadProject() {
    try {
        const value = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (value &&
            typeof value.approved === 'boolean' &&
            Array.isArray(value.versions) &&
            value.versions.length &&
            value.versions.every((v, i) => v.id === i + 1 && typeof v.label === 'string') &&
            [value.draft, ...value.versions.map((v) => v.data)].every((d) => [d.name, d.type, d.audience, d.message, d.source, d.headline, d.caption, d.copy].every((s) => typeof s === 'string') &&
                Array.isArray(d.story) &&
                d.story.length === 3 &&
                d.story.every((s) => typeof s === 'string') &&
                Number.isInteger(d.format) &&
                formats[d.format] &&
                Number.isInteger(d.palette) &&
                palettes[d.palette] &&
                Number.isFinite(d.scale) &&
                d.scale >= 64 &&
                d.scale <= 110))
            return value;
    }
    catch { }
    return example();
}
let project = loadProject();
let step = 2, compare = false, comparison = 1, timer = 0;
const draft = () => project.draft;
const latest = () => project.versions[project.versions.length - 1];
const dirty = () => JSON.stringify(draft()) !== JSON.stringify(latest().data);
function notify(text) {
    element('notice').textContent = text;
    element('notice').classList.add('show');
    clearTimeout(timer);
    timer = window.setTimeout(() => element('notice').classList.remove('show'), 3000);
}
function persist() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(project));
        element('saveStatus').innerHTML = icon('check') + '已存至本地';
    }
    catch {
        element('saveStatus').textContent = '仅本次会话有效';
    }
}
function change() {
    project.approved = false;
    persist();
    element('projectName').textContent = draft().name || '未命名项目';
    if (element('version'))
        element('version').textContent = dirty() ? '草稿' : 'V' + latest().id;
}
function archive(label) {
    if (!dirty())
        return false;
    comparison = latest().id;
    project.versions.push({ id: latest().id + 1, label, data: copyDraft(draft()) });
    persist();
    return true;
}
function go(to) {
    step = to;
    compare = false;
    render();
    window.scrollTo(0, 0);
}
function dialog(title, body) {
    modal.innerHTML =
        '<div class="modalHead"><h2>' +
            title +
            '</h2><button id="close" aria-label="关闭">' +
            icon('close') +
            '</button></div>' +
            body;
    element('close').onclick = () => modal.close();
    modal.showModal();
}
function button(id, text, cls = '') {
    return '<button class="' + cls + '" id="' + id + '">' + text + '</button>';
}
function setAction(id, fn) {
    element(id).onclick = fn;
}
function showHistory() {
    dialog('历史版本', '<p class="hint">恢复为新草稿。未归档的修改会自动保留。</p><div class="editions">' +
        project.versions
            .slice()
            .reverse()
            .map((v) => '<div class="edition"><canvas data-edition="' +
            v.id +
            '"></canvas><div><b>V' +
            v.id +
            ' · ' +
            escapeHtml(v.label) +
            '</b><p>' +
            paletteNames[v.data.palette] +
            ' · ' +
            escapeHtml(v.data.headline.replace('\n', '，')) +
            '</p></div><button data-restore="' +
            v.id +
            '">恢复</button></div>')
            .join('') +
        '</div>');
    project.versions.forEach((v) => {
        drawPoster(modal.querySelector('[data-edition="' + v.id + '"]'), v.data, 150);
        modal.querySelector('[data-restore="' + v.id + '"]').onclick = () => {
            archive('恢复前的草稿');
            project.draft = copyDraft(v.data);
            change();
            modal.close();
            go(2);
            notify('已恢复 V' + v.id + '，需要重新审核');
        };
    });
}
function setup() {
    element('history').innerHTML = icon('history') + '历史版本';
    element('export').innerHTML = icon('download') + '导出素材';
    element('about').innerHTML = icon('info') + '项目说明';
    element('reset').innerHTML = icon('reset') + '重置示例';
    setAction('history', showHistory);
    setAction('export', () => go(project.approved && !dirty() && !issues().length ? 5 : 4));
    setAction('about', () => dialog('关于 FinPilot AI', '<div class="intro"><p>柴佳丽 · 金融营销 AIGC 产品设计案例</p><p>这份独立演示用虚构的屿见课堂说明选稿、局部修改和人工复核流程。你可以保留帆船，切换背景，再比较两个版本。</p><p>候选文案与分镜由本地模板组合，海报由图层实时合成。没有连接企业系统、在线生成模型或真实审核服务。草稿仅保存在本浏览器。</p><a href="https://github.com/BAILU-04/FinPilot-AI#readme" rel="noopener" target="_blank">阅读项目案例 ↗</a></div>'));
    setAction('reset', () => {
        dialog('重置示例？', '<p class="hint">当前浏览器中的修改、审核状态和历史版本都会清空。</p><div class="foot">' +
            button('cancel', '取消') +
            button('confirm', '重置示例', 'solid') +
            '</div>');
        setAction('cancel', () => modal.close());
        setAction('confirm', () => {
            project = example();
            comparison = 1;
            persist();
            modal.close();
            go(2);
        });
    });
    sail.onload = () => paint();
    sail.onerror = () => notify('帆船图层加载失败，请刷新后重试');
    persist();
    render();
}
function render() {
    element('projectName').textContent = draft().name || '未命名项目';
    document.querySelector('nav').innerHTML = steps
        .map((s, i) => '<button data-step="' +
        i +
        '"' +
        (i === step ? ' aria-current="step"' : '') +
        '>' +
        icon(stepIcons[i]) +
        s +
        (i === step ? icon('chevron') : '') +
        '</button>')
        .join('');
    document.querySelectorAll('[data-step]').forEach((b, i) => (b.onclick = () => go(i)));
    document.querySelector('nav [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (step === 2) {
        visual();
        return;
    }
    main.innerHTML =
        '<div class="sheet"><div class="heading"><div><span class="overline">FINPILOT AI &nbsp; / &nbsp; 0' +
            (step + 1) +
            '</span><h1>' +
            steps[step] +
            '</h1></div>' +
            button('return', icon('paint') + '回到画布') +
            '</div><div id="body"></div></div>';
    setAction('return', () => go(2));
    if (step === 0)
        briefPage();
    if (step === 1)
        copyPage();
    if (step === 3)
        storyPage();
    if (step === 4)
        reviewPage();
    if (step === 5)
        deliveryPage();
}
function field(label, id, value, len, rows = 1) {
    const attr = ' id="' + id + '" maxlength="' + len + '"';
    const safe = escapeHtml(value);
    return ('<label class="field">' +
        label +
        (rows > 1
            ? '<textarea rows="' + rows + '"' + attr + '>' + safe + '</textarea>'
            : '<input type="text"' + attr + ' value="' + safe + '">') +
        '</label>');
}
function bindInput(id, apply) {
    const el = element(id);
    el.oninput = () => {
        apply(el.value);
        change();
        paint();
    };
}
function selectField(label, id, values, current) {
    return ('<label class="field">' +
        label +
        '<select id="' +
        id +
        '">' +
        values
            .map((v, i) => '<option value="' + i + '" ' + (i === current ? 'selected' : '') + '>' + v + '</option>')
            .join('') +
        '</select></label>');
}
function navFoot(prev, next, label) {
    return ('<div class="foot">' +
        (prev >= 0 ? button('prev', icon('prev') + steps[prev]) : '') +
        button('next', label + icon('next'), 'solid') +
        '</div>');
}
function wireNav(prev, next) {
    if (prev >= 0)
        setAction('prev', () => go(prev));
    setAction('next', () => go(next));
}
function briefPage() {
    const d = draft(), types = ['基金投教', '保险科普'];
    element('body').innerHTML =
        '<p class="desc">先写清向谁介绍什么，再约定哪些信息可以写进素材。</p><div class="panel"><div class="grid">' +
            field('活动名称', 'name', d.name, 26) +
            selectField('业务场景', 'type', types, types.indexOf(d.type)) +
            field('目标受众', 'audience', d.audience, 30) +
            selectField('投放规格', 'format', formats, d.format) +
            '</div>' +
            field('核心信息', 'message', d.message, 60) +
            field('可引用资料 · 人工核对依据', 'source', d.source, 500, 4) +
            '<small>请使用虚构资料体验。修改活动简报会保留现有选稿，下一步可以重新选择文案。</small></div>' +
            navFoot(-1, 1, '选择文案');
    for (const key of ['name', 'audience', 'message', 'source'])
        bindInput(key, (v) => (d[key] = v));
    element('type').onchange = () => {
        d.type = types[+element('type').value];
        change();
    };
    element('format').onchange = () => {
        d.format = +element('format').value;
        change();
    };
    wireNav(-1, 1);
}
function proposals() {
    const d = draft(), fund = d.type === '基金投教';
    const topic = fund ? '基金' : '保险';
    return [
        {
            name: '场景引导',
            headline: fund ? '读懂风险\n从容启航' : '看懂保障\n从容启航',
            caption: '给新手的第一堂' + topic + '课',
            copy: '第一次打开' +
                (fund ? '产品资料' : '保险条款') +
                '，应该从哪里读起？来' +
                d.name +
                '，一起' +
                d.message +
                '。',
        },
        {
            name: '提问开场',
            headline: topic + '入门\n先看什么？',
            caption: d.audience.length <= 14 ? '为' + d.audience + '准备的阅读课' : topic + '资料阅读课',
            copy: '想了解' +
                topic +
                '，却不知道从哪里开始？在「' +
                d.name +
                '」，我们从一个小问题讲起。' +
                d.message +
                '。',
        },
        {
            name: '课程邀请',
            headline: '一起读懂\n' + topic + '资料',
            caption: (d.name.length <= 16 ? d.name : topic) + ' · 公开课',
            copy: '邀请' + d.audience + '一起参加「' + d.name + '」。本期主题是' + d.message + '。',
        },
    ];
}
function copyPage() {
    const d = draft(), options = proposals();
    element('body').innerHTML =
        '<p class="desc">根据简报组合三种开场方式。选择后可以继续编辑，现有画面会保留。</p><div class="cards">' +
            options
                .map((o, i) => '<button class="proposal" id="idea' +
                i +
                '"><span>0' +
                (i + 1) +
                ' &nbsp; ' +
                o.name +
                '</span><strong>' +
                escapeHtml(o.headline.replace('\n', '，')) +
                '</strong><p>' +
                escapeHtml(o.copy) +
                '</p><b>采用文案 ' +
                icon('next') +
                '</b></button>')
                .join('') +
            '</div><div class="panel compact">' +
            field('选定的营销正文', 'copy', d.copy, 300, 3) +
            '<small>采用新文案会同步更新海报标题和副标题。分镜可在下一环节单独更新。</small></div>' +
            navFoot(0, 2, '调整画面');
    options.forEach((o, i) => setAction('idea' + i, () => {
        archive('换稿前的版本');
        d.headline = o.headline;
        d.caption = o.caption.slice(0, 22);
        d.copy = o.copy;
        change();
        archive(o.name);
        copyPage();
        notify('已采用「' + o.name + '」，画面主体已保留');
    }));
    bindInput('copy', (v) => (d.copy = v));
    wireNav(0, 2);
}
function visual() {
    const d = draft();
    const prior = project.versions.find((v) => v.id === comparison) || project.versions[0];
    main.innerHTML =
        '<div class="design"><section class="workspace"><div class="toolHead"><div><h1>视觉创作</h1><span class="version" id="version">' +
            (dirty() ? '草稿' : 'V' + latest().id) +
            '</span></div>' +
            button('compare', icon('compare') + (compare ? '退出对比' : '版本对比'), compare ? 'chosen' : '') +
            '</div>' +
            '<div class="stage' +
            (compare ? ' dual' : '') +
            '">' +
            (compare
                ? '<figure><canvas id="prior" aria-label="之前的版本"></canvas><select id="compareList" aria-label="选择对比版本">' +
                    project.versions
                        .map((v) => '<option value="' +
                        v.id +
                        '" ' +
                        (v.id === prior.id ? 'selected' : '') +
                        '>V' +
                        v.id +
                        ' · ' +
                        escapeHtml(v.label) +
                        '</option>')
                        .join('') +
                    '</select></figure>'
                : '') +
            '<figure><canvas id="poster" aria-label="当前海报预览"></canvas>' +
            (compare ? '<figcaption>当前画面</figcaption>' : '') +
            '</figure></div>' +
            '<div class="stageFoot"><span>' +
            icon('paint') +
            '1080 × ' +
            heights[d.format] +
            ' px</span>' +
            button('formatEdit', formats[d.format] + icon('chevron')) +
            '</div></section>' +
            '<section class="inspector"><div class="editHead"><h2>' +
            icon('tune') +
            '局部调整</h2><span class="lock">' +
            icon('lock') +
            '主体锁定</span></div>' +
            '<div class="editControls"><div class="fieldTitle">背景方案</div><div class="themes">' +
            paletteNames
                .map((name, i) => '<button data-theme="' +
                i +
                '" aria-pressed="' +
                (i === d.palette) +
                '"><span><canvas id="swatch' +
                i +
                '"></canvas>' +
                icon('check') +
                '</span>' +
                name +
                '</button>')
                .join('') +
            '</div>' +
            '<div class="fine"><label for="size">帆船大小</label><output id="percentage">' +
            d.scale +
            '%</output></div><input type="range" min="64" max="110" value="' +
            d.scale +
            '" id="size">' +
            '<div class="toggles"><label><input type="checkbox" id="sun" ' +
            (d.sun ? 'checked' : '') +
            '>太阳</label><label><input type="checkbox" id="birds" ' +
            (d.birds ? 'checked' : '') +
            '>飞鸟</label></div><hr>' +
            field('海报标题 · 最多两行，每行 8 字', 'headline', d.headline, 17, 2) +
            field('副标题', 'caption', d.caption, 22) +
            '</div>' +
            '<div class="editBottom">' +
            button('save', icon('plus') + '保存为新版本', 'solid') +
            button('story', '编辑视频分镜' + icon('next'), 'plain') +
            '</div></section></div>';
    setAction('compare', () => {
        compare = !compare;
        visual();
    });
    setAction('formatEdit', () => go(0));
    if (compare)
        element('compareList').onchange = () => {
            comparison = +element('compareList').value;
            paint();
        };
    document.querySelectorAll('[data-theme]').forEach((b, i) => (b.onclick = () => {
        d.palette = i;
        change();
        document
            .querySelectorAll('[data-theme]')
            .forEach((item, k) => item.setAttribute('aria-pressed', String(k === i)));
        paint();
    }));
    for (const key of ['sun', 'birds'])
        element(key).onchange = () => {
            d[key] = element(key).checked;
            change();
            paint();
        };
    bindInput('headline', (v) => {
        const rows = v.split('\n');
        if (rows.length === 1 && rows[0].length > 8)
            rows.splice(0, 1, v.slice(0, 8), v.slice(8));
        const text = rows
            .slice(0, 2)
            .map((l) => l.slice(0, 8))
            .join('\n');
        if (v !== text) {
            element('headline').value = text;
            if (v.replaceAll('\n', '').length > text.replaceAll('\n', '').length)
                notify('海报标题最多两行，每行 8 字');
        }
        d.headline = text;
    });
    bindInput('caption', (v) => (d.caption = v));
    bindInput('size', (v) => {
        d.scale = +v;
        element('percentage').textContent = v + '%';
    });
    setAction('save', () => {
        const prev = latest().data;
        const label = prev.palette !== d.palette
            ? '切换到' + paletteNames[d.palette]
            : prev.headline !== d.headline
                ? '调整标题'
                : '局部调整';
        if (!archive(label)) {
            notify('当前版本已保存，修改后可再保存');
            return;
        }
        visual();
        notify('已保存 V' + latest().id + '，可与之前的版本对比');
    });
    setAction('story', () => go(3));
    paint();
}
function paint() {
    const d = draft();
    if (element('poster'))
        drawPoster(element('poster'), d);
    if (element('prior'))
        drawPoster(element('prior'), (project.versions.find((v) => v.id === comparison) || project.versions[0]).data);
    paletteNames.forEach((_, i) => {
        const canvas = element('swatch' + i);
        if (canvas)
            drawPoster(canvas, { ...d, format: 0, palette: i, headline: '', caption: '', scale: 95 }, 240);
    });
}
function storyPage() {
    const d = draft();
    element('body').innerHTML =
        '<p class="desc">15 秒脚本 · 用已选文案安排三个镜头，分镜可以单独修改。</p><div class="storyTools">' +
            button('useCopy', icon('spark') + '从当前文案重新编排') +
            '</div><div class="panel shots">' +
            d.story
                .map((line, i) => '<div class="shot"><div><b>0' +
                (i + 1) +
                ' &nbsp; ' +
                ['开场', '主题', '收尾'][i] +
                '</b><small>' +
                ['00 – 03 s', '03 – 11 s', '11 – 15 s'][i] +
                '</small></div>' +
                field('画面与旁白', 'shot' + i, line, 420, 3) +
                '</div>')
                .join('') +
            '</div>' +
            navFoot(2, 4, '进入审核');
    d.story.forEach((_, i) => bindInput('shot' + i, (v) => (d.story[i] = v)));
    setAction('useCopy', () => {
        archive('分镜更新前');
        d.story = createStory(d);
        change();
        storyPage();
        notify('已更新分镜，先前内容保留在历史版本中');
    });
    wireNav(2, 4);
}
function issues() {
    const d = draft();
    const fields = [
        ['活动名称', d.name, 0],
        ['目标受众', d.audience, 0],
        ['核心信息', d.message, 0],
        ['引用资料', d.source, 0],
        ['营销正文', d.copy, 1],
        ['海报标题', d.headline, 2],
        ['副标题', d.caption, 2],
        ...d.story.map((t, i) => ['镜头 ' + (i + 1), t, 3]),
    ];
    const flags = [];
    for (const [label, text, to] of fields) {
        if (!text.trim())
            flags.push({ message: label + '尚未填写', to });
        if (label === '引用资料')
            continue;
        const hit = text
            .replace(/[\s，。、！!·]/g, '')
            .match(/保本保息|稳赚不赔|零风险|无风险|保证收益|稳赚|必赔|百分百赔付|收益翻倍|承诺收益|100%赔付|绝对安全|保收益/);
        if (hit)
            flags.push({ message: label + '含「' + hit[0] + '」，请核实并修改', to });
    }
    return flags;
}
function reviewPage() {
    const d = draft(), flags = issues();
    const checks = [
        '文案与引用资料一致，已核实关键信息',
        '画面主体、文字和渠道规格符合简报',
        '已逐镜检查脚本与风险表达',
    ];
    element('body').innerHTML =
        '<p class="desc">先排查缺失项和示例风险词，再由你逐项确认。规则匹配不能代替正式审核。</p>' +
            '<div class="reviewGrid"><div class="panel reviewPreview"><canvas id="poster" aria-label="待审核海报"></canvas>' +
            button('reedit', icon('paint') + '返回修改') +
            '</div><div class="panel reviewText"><h2>' +
            icon('review') +
            (flags.length ? flags.length + ' 项待处理' : '未命中示例风险词') +
            '</h2>' +
            flags.map((item, i) => button('fix' + i, escapeHtml(item.message) + icon('next'), 'flag')).join('') +
            '<h3>活动简报</h3><p>' +
            escapeHtml([d.name, d.type, d.audience, formats[d.format], d.message].join(' · ')) +
            '</p><h3>引用资料</h3><p>' +
            escapeHtml(d.source) +
            '</p><h3>营销正文</h3><p>' +
            escapeHtml(d.copy) +
            '</p><h3>视频分镜</h3>' +
            d.story.map((line, i) => '<p>0' + (i + 1) + '　' + escapeHtml(line) + '</p>').join('') +
            '<hr>' +
            checks
                .map((text, i) => '<label class="reviewCheck"><input type="checkbox" id="r' +
                i +
                '" ' +
                (project.approved ? 'checked ' : '') +
                (flags.length ? 'disabled' : '') +
                '>' +
                text +
                '</label>')
                .join('') +
            button('accept', '确认并进入交付' + icon('next'), 'solid') +
            '</div></div>';
    paint();
    setAction('reedit', () => go(2));
    flags.forEach((flag, i) => setAction('fix' + i, () => go(flag.to)));
    const sync = () => {
        const ready = checks.every((_, i) => element('r' + i).checked) && !flags.length;
        element('accept').disabled = !ready;
        if (!ready && project.approved) {
            project.approved = false;
            persist();
        }
    };
    checks.forEach((_, i) => (element('r' + i).onchange = sync));
    sync();
    setAction('accept', () => {
        if (issues().length)
            return;
        archive('审核定稿');
        project.approved = true;
        persist();
        go(5);
    });
}
function downloadFile(blob, filename) {
    const a = document.createElement('a'), link = URL.createObjectURL(blob);
    a.href = link;
    a.download = 'FinPilot-V' + latest().id + '-' + filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(link), 15000);
}
function deliveryPage() {
    const d = draft();
    if (!project.approved || issues().length || dirty()) {
        element('body').innerHTML =
            '<div class="panel pending"><h2>' +
                icon('lock') +
                '素材待审核</h2><p class="desc">当前版本尚未确认。修改内容后，需要重新审核才能导出。</p>' +
                button('backReview', '去审核' + icon('next'), 'solid') +
                '</div>';
        setAction('backReview', () => go(4));
        return;
    }
    element('body').innerHTML =
        '<p class="desc">V' +
            latest().id +
            ' · 本地演示已确认。导出不触发任何外部发布。</p><div class="reviewGrid deliver"><div class="panel reviewPreview"><canvas id="poster" aria-label="已确认海报"></canvas></div><div class="panel"><h2>' +
            escapeHtml(d.name) +
            '</h2><p>' +
            escapeHtml(d.copy) +
            '</p><p class="desc">' +
            formats[d.format] +
            '　/　' +
            paletteNames[d.palette] +
            '</p>' +
            button('png', icon('download') + '下载海报 PNG', 'solid') +
            button('textFile', icon('download') + '下载文案、分镜与审核记录') +
            button('backReview', '查看审核内容', 'plain') +
            '</div></div>';
    paint();
    setAction('backReview', () => go(4));
    setAction('png', async () => {
        try {
            await sail.decode();
            const canvas = element('poster');
            drawPoster(canvas, d);
            canvas.toBlob((blob) => (blob ? downloadFile(blob, 'poster.png') : notify('导出失败，请重新尝试')), 'image/png');
        }
        catch {
            notify('无法导出海报。请通过本地 HTTP 服务或在线演示打开页面。');
        }
    });
    setAction('textFile', () => {
        const data = [
            'FinPilot AI · ' + d.name + ' · V' + latest().id,
            '虚构案例，仅供流程演示。',
            d.type + ' · ' + formats[d.format] + ' · ' + d.audience,
            d.message,
            '【资料依据】',
            d.source,
            '【海报】',
            d.headline,
            d.caption,
            '【营销正文】',
            d.copy,
            '【分镜】',
            ...d.story.map((line, i) => ['00–03s', '03–11s', '11–15s'][i] + '  ' + line),
            '【演示审核】',
            '已确认资料与文案、画面与规格、分镜与风险表达。此记录不代表机构审批。',
        ];
        downloadFile(new Blob(['\ufeff' + data.join('\n\n')], { type: 'text/plain;charset=utf-8' }), 'content.txt');
    });
}
setup();
