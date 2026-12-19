#!/usr/bin/env python3
"""Applique les modifications du site (voir LISEZMOI.md).

À lancer DEPUIS LA RACINE DU PROJET ASTRO (le dossier qui contient package.json) :
    python3 /chemin/vers/modifs-site-volley/appliquer_modifications.py

1. copie les fichiers nouveaux ou remplacés (dossier « fichiers »)
2. applique les modifications ancien texte -> nouveau texte (modifications.txt)
3. applique les remplacements globaux (nom du club, « senior », salle polyvalente)
Le script peut être relancé sans risque : ce qui est déjà appliqué est ignoré.
"""
import pathlib
import shutil
import sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = pathlib.Path.cwd()

# (ancien, nouveau) — appliqués dans cet ordre sur src/ et public/live-admin.html
GLOBAL = [
    ("Salle François Rivart", "Salle polyvalente"),
    ("salle François Rivart", "salle polyvalente"),
    ("Rue d'en Haut", "rue d'en Haut"),
    ("FRL Volley-Ball Dompierre sur Helpe", "FRL - Volley Ball Dompierre sur Helpe"),
    ("Sénior", "Senior"),
    ("sénior", "senior"),
]


def lire(p):
    with open(p, encoding="utf-8", newline="") as f:
        return f.read()


def ecrire(p, t):
    with open(p, "w", encoding="utf-8", newline="") as f:
        f.write(t)


def parse(chemin):
    """modifications.txt -> [(fichier, ancien, nouveau)]"""
    edits, fichier, etat, old, new = [], None, None, [], []
    for ligne in lire(chemin).splitlines():
        if etat is None:
            if ligne.startswith("##FICHIER "):
                fichier = ligne[len("##FICHIER "):].strip()
            elif ligne == "<<<<":
                etat, old, new = "old", [], []
        elif etat == "old":
            if ligne == "====":
                etat = "new"
            else:
                old.append(ligne)
        elif etat == "new":
            if ligne == ">>>>":
                edits.append((fichier, "\n".join(old), "\n".join(new)))
                etat = None
            else:
                new.append(ligne)
    return edits


def main():
    if not (ROOT / "package.json").exists() or not (ROOT / "src").exists():
        sys.exit("Lancez ce script depuis la racine du projet Astro (dossier contenant package.json et src/).")

    # 1. fichiers nouveaux / remplacés
    print("== Fichiers copiés")
    src = HERE / "fichiers"
    for f in sorted(p for p in src.rglob("*") if p.is_file()):
        rel = f.relative_to(src)
        dest = ROOT / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(f, dest)
        print("  copié      ", rel)

    # 2. modifications ancien -> nouveau
    print("== Modifications")
    ok = deja = ko = 0
    for rel, old, new in parse(HERE / "modifications.txt"):
        p = ROOT / rel
        if not p.exists():
            print("  ABSENT     ", rel)
            ko += 1
            continue
        t = lire(p)
        if "\r\n" in t:  # fichier en fins de ligne Windows
            old, new = old.replace("\n", "\r\n"), new.replace("\n", "\r\n")
        if new.strip() and new in t:
            deja += 1
        elif old in t:
            if t.count(old) > 1:
                print("  PLUSIEURS  ", rel, "->", old[:60].replace("\n", " "))
                ko += 1
                continue
            ecrire(p, t.replace(old, new, 1))
            ok += 1
        elif not new.strip():
            deja += 1  # suppression déjà faite
        else:
            print("  NON TROUVÉ ", rel, "->", old[:70].replace("\n", " "))
            ko += 1
    print(f"  {ok} appliquées, {deja} déjà faites, {ko} à reprendre à la main")

    # 3. remplacements globaux
    print("== Remplacements globaux")
    cibles = [p for p in (ROOT / "src").rglob("*") if p.is_file() and p.suffix in {".astro", ".ts", ".mjs", ".css"}]
    live = ROOT / "public" / "live-admin.html"
    if live.exists():
        cibles.append(live)
    for p in sorted(cibles):
        t = lire(p)
        n = t
        for a, b in GLOBAL:
            n = n.replace(a, b)
        if n != t:
            ecrire(p, n)
            print("  modifié    ", p.relative_to(ROOT))

    print("\nTerminé. Étapes suivantes : voir LISEZMOI.md (logos, npm install, photos d'affiche).")
    if ko:
        print("ATTENTION : certaines modifications n'ont pas pu être appliquées (voir plus haut).")


if __name__ == "__main__":
    main()
