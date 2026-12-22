/*
 * Le README annonce le nombre de leçons par niveau et par matière. Ce contrôle
 * recompte de son côté — les leçons chargées par index.html, leur `level` et
 * leur `matiere` — et échoue si le tableau du README ne dit plus la même chose.
 * Pour le remettre à jour : python3 docs/compteurs.py
 */
var err = [];
function ko(m) { err.push(m); }
var NOMS = { '6eme': '6ème', '5eme': '5ème', '4eme': '4ème', '3eme': '3ème', '2nde': '2nde', '1ere': '1ère', 'terminale': 'Terminale' };
var JEUX = ['rendez-vous-marseille'];

var html = readFile('index.html'), re = /<script src="(lessons\/[^"]+)"/g, m, compte = {}, total = { maths: 0, pc: 0 }, avecExos = 0;
while ((m = re.exec(html))) {
  var src = readFile(m[1]);
  var id = (/^\s*id:\s*'([^']+)'/m.exec(src) || [])[1], niveau = (/^\s*level:\s*'([^']+)'/m.exec(src) || [])[1];
  var matiere = (/^\s*matiere:\s*'([^']+)'/m.exec(src) || [])[1] || 'maths';
  if (!id || !niveau) { ko(m[1] + ' : id ou level illisible'); continue; }
  if (JEUX.indexOf(id) >= 0) continue;
  if (!NOMS[niveau]) { ko(m[1] + ' : niveau inconnu « ' + niveau + ' »'); continue; }
  compte[niveau] = compte[niveau] || { maths: 0, pc: 0 };
  compte[niveau][matiere]++; total[matiere]++;
  if (/^\s*exercices:\s*\[\s*'/m.test(src)) avecExos++;
}

var readme = readFile('README.md'), b = /<!-- compteurs:debut -->([\s\S]*?)<!-- compteurs:fin -->/.exec(readme);
if (!b) ko('README.md : le bloc des compteurs (entre les repères compteurs:debut et compteurs:fin) manque');
else {
  var lu = {};
  b[1].split('\n').forEach(function (l) {
    var c = l.split('|').map(function (x) { return x.replace(/\*/g, '').trim(); });
    if (c.length < 6 || !/^\d+$/.test(c[4])) return;
    lu[c[1]] = { maths: c[2] === '—' ? 0 : +c[2], pc: c[3] === '—' ? 0 : +c[3], total: +c[4] };
  });
  function compare(nom, a) {
    var r = lu[nom];
    if (!r) { ko('README.md : la ligne « ' + nom + ' » manque (' + a.maths + ' de maths, ' + a.pc + ' de physique-chimie)'); return; }
    if (r.maths !== a.maths || r.pc !== a.pc || r.total !== a.maths + a.pc)
      ko('README.md, ligne « ' + nom + ' » : ' + r.maths + ' / ' + r.pc + ' / ' + r.total + ' annoncés, ' + a.maths + ' / ' + a.pc + ' / ' + (a.maths + a.pc) + ' comptés');
    delete lu[nom];
  }
  Object.keys(compte).forEach(function (n) { compare(NOMS[n], compte[n]); });
  compare('Total', total);
  Object.keys(lu).forEach(function (n) { ko('README.md : la ligne « ' + n + ' » ne correspond à aucune leçon'); });
  var tout = total.maths + total.pc;
  if (b[1].indexOf('**' + tout + ' leçons**') < 0) ko('README.md : la phrase doit annoncer ' + tout + ' leçons');
  if (b[1].indexOf('**' + avecExos + ' leçons mènent') < 0) ko('README.md : ' + avecExos + ' leçons mènent à un entraînement');
}

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); print('  → python3 docs/compteurs.py'); }
else print('LE README ANNONCE ' + (total.maths + total.pc) + ' LEÇONS (' + total.maths + ' DE MATHS, ' + total.pc + ' DE PHYSIQUE-CHIMIE), NIVEAU PAR NIVEAU, COMME LE SITE');
