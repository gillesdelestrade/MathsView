#!/usr/bin/env python3
"""Met à jour, dans README.md, le bloc des compteurs : nombre de leçons par
niveau et par matière, générateurs d'exercices, leçons menant à un entraînement.

    python3 docs/compteurs.py            réécrit le bloc (entre les deux repères)
    python3 docs/compteurs.py --verifie  ne touche à rien ; code 1 si le bloc est périmé

À lancer avant chaque push. Le contrôle tests/site-readme-compteurs.js recompte
de son côté et échoue si le README n'est plus à jour.
"""
import os, re, sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEBUT, FIN = '<!-- compteurs:debut -->', '<!-- compteurs:fin -->'
NIVEAUX = [('6eme', '6ème'), ('5eme', '5ème'), ('4eme', '4ème'), ('3eme', '3ème'),
           ('2nde', '2nde'), ('1ere', '1ère'), ('terminale', 'Terminale')]
JEUX = ['rendez-vous-marseille']          # enregistrés comme des leçons, comptés à part


def lire(chemin):
    with open(os.path.join(RACINE, chemin), encoding='utf-8') as f:
        return f.read()


def bloc():
    fichiers = re.findall(r'<script src="(lessons/[^"]+)"', lire('index.html'))
    compte, avec_exos, jeux = {}, 0, 0
    for f in fichiers:
        src = lire(f)
        ident = re.search(r"^\s*id:\s*'([^']+)'", src, re.M).group(1)
        if ident in JEUX:
            jeux += 1
            continue
        niveau = re.search(r"^\s*level:\s*'([^']+)'", src, re.M).group(1)
        m = re.search(r"^\s*matiere:\s*'([^']+)'", src, re.M)
        matiere = m.group(1) if m else 'maths'
        compte[(niveau, matiere)] = compte.get((niveau, matiere), 0) + 1
        if re.search(r"^\s*exercices:\s*\[\s*'", src, re.M):
            avec_exos += 1
    inconnus = {n for n, _ in compte} - {n for n, _ in NIVEAUX}
    if inconnus:
        sys.exit('niveau inconnu : ' + ', '.join(sorted(inconnus)))
    generateurs = len(re.findall(r"code:\s*'", lire('exos/catalogue.js')))
    maths = sum(v for (n, m), v in compte.items() if m == 'maths')
    pc = sum(v for (n, m), v in compte.items() if m == 'pc')
    total = maths + pc
    jeu = {0: '', 1: ' et **un jeu de repérage**'}.get(jeux, ' et **%d jeux**' % jeux)
    lignes = [
        DEBUT,
        "État actuel : **%d leçons** (%d de maths, %d de physique-chimie)%s, **%d générateurs d'exercices** couvrant %d compétences ;"
        % (total, maths, pc, jeu, generateurs, generateurs),
        '**%d leçons mènent directement à un entraînement**.' % avec_exos,
        '',
        '| Niveau | Maths | Physique-chimie | Total |',
        '|---|---:|---:|---:|',
    ]
    for cle, nom in NIVEAUX:
        a, b = compte.get((cle, 'maths'), 0), compte.get((cle, 'pc'), 0)
        if a + b:
            lignes.append('| %s | %s | %s | %d |' % (nom, a or '—', b or '—', a + b))
    lignes.append('| **Total** | **%d** | **%d** | **%d** |' % (maths, pc, total))
    lignes.append('')
    lignes.append("Une leçon est comptée dans le niveau où elle est enseignée d'abord, même si elle est rappelée plus tard.")
    lignes.append(FIN)
    return '\n'.join(lignes)


def main():
    readme = lire('README.md')
    if DEBUT not in readme or FIN not in readme:
        sys.exit('README.md : repères %s … %s introuvables' % (DEBUT, FIN))
    avant, reste = readme.split(DEBUT, 1)
    apres = reste.split(FIN, 1)[1]
    neuf = avant + bloc() + apres
    if '--verifie' in sys.argv:
        if neuf != readme:
            sys.exit('README.md : compteurs périmés — lancer python3 docs/compteurs.py')
        print('README.md : compteurs à jour')
        return
    if neuf != readme:
        with open(os.path.join(RACINE, 'README.md'), 'w', encoding='utf-8') as f:
            f.write(neuf)
        print('README.md : compteurs mis à jour')
    else:
        print('README.md : compteurs déjà à jour')


if __name__ == '__main__':
    main()
