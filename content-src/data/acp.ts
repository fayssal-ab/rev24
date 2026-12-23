import { setCtx, L, h, p, key, plain, proof, formula, def, table, trap, exam, tip, example, quiz, single, multi, num, ex } from '../lib';
import type { Chapter } from '../../src/lib/schema';

/**
 * ACP normée (TD Pr. A. Fadil) — Exercice 1 « Démonstrations », parties A à D (questions 1 à 10),
 * puis l'ACP à deux variables (cas où tout se calcule à la main) et l'ACP à trois variables.
 * Notations du TD : X (n × p) données brutes, Xc centrées, Z centrées-réduites, R = (1/n) ZᵀZ,
 * λ1 ≥ … ≥ λp valeurs propres de R, uk vecteurs propres unitaires, Fk = Z uk composantes principales.
 * Variances en 1/n (convention de l'ACP), pas en 1/(n − 1).
 */

setCtx('data', 'acp');

const R = String.raw;

export const questions = [
  single('acp-01', 1, ["Dans l'ACP **normée**, on travaille sur la matrice :", "F ACP **normée**, kankhdmou 3la matrice :", 'In a **normed** PCA we work on the matrix:'],
    [['des corrélations R = (1/n) ZᵀZ', 'dyal corrélations R = (1/n) ZᵀZ', 'of correlations R = (1/n) ZᵀZ'], ['des covariances des données brutes', 'covariances dyal données brutes', 'of covariances of the raw data'], ['des données brutes X', 'données brutes X', 'the raw data X'], ['des distances entre individus', 'distances bin individus', 'of distances between individuals']], 0,
    ["Normée = on centre **et on réduit** chaque variable : Z. La matrice de covariance de Z est exactement la matrice des corrélations R = (1/n) ZᵀZ.", 'Normée = centrer + réduire → Z ; covariance dyal Z = R (corrélations).', 'Normed = centre and scale → Z; the covariance of Z is R.'],
    [["Ça c'est l'ACP **non normée** (sur Xc).", 'Hadi ACP **non normée**.', 'That is the **non-normed** PCA.'], ['On ne diagonalise jamais X directement.', 'Ma kandiagonalisiwch X.', 'X is never diagonalised directly.'], ["Ce sont les méthodes de classification, pas l'ACP.", 'Hadi classification, machi ACP.', 'That is clustering, not PCA.']], ['acp', 'R']),
  single('acp-02', 2, ["Pourquoi les résultats de l'ACP normée ne dépendent-ils **pas** des unités (cm, m, kg…) ?", '3lach ACP normée **ma katb9ach** 3la unités (cm, m, kg…) ?', 'Why do normed PCA results **not** depend on the units?'],
    [['Car rjℓ ne change pas si Xj devient aXj + b avec a > 0', '7it rjℓ ma katbeddelch ila Xj wellat aXj + b b a > 0', 'Because rjℓ is unchanged when Xj becomes aXj + b with a > 0'], ['Car les valeurs propres sont toujours égales à 1', '7it valeurs propres dima = 1', 'Because eigenvalues are always 1'], ['Car on divise par n', '7it kanfasmou 3la n', 'Because we divide by n'], ['Car on retire les unités à la main', '7it kan7iydou unités b yeddina', 'Because we remove units by hand']], 0,
    ["Changer d'unité = Xj → aXj + b. Centrer retire b, réduire divise par |a|·σj : Zj est inchangée (a > 0), donc R et toute l'ACP aussi.", 'aXj + b → centrer y7iyed b, réduire y9sem 3la a → Zj nefsha → R nefsha.', 'Centring removes b, scaling divides by a: Zj is unchanged, so is R.'],
    [['La somme des λk vaut p, mais elles ne valent pas toutes 1.', 'Σλk = p walakin machi kolhom 1.', 'Σλk = p, they are not all 1.'], ['Diviser par n ne supprime pas une unité.', 'n ma y7iydch unité.', 'Dividing by n does not remove a unit.'], ["C'est la réduction (÷ σj) qui le fait automatiquement.", 'Réduction (÷ σj) hiya li katdirha.', 'Scaling (÷ σj) does it automatically.']], ['acp', 'unites']),
  num('acp-03', 1, ['ACP normée sur **p = 5** variables. Que vaut λ1 + λ2 + … + λ5 ?', 'ACP normée b **p = 5** variables. Ch7al λ1 + … + λ5 ?', 'Normed PCA on **p = 5** variables. What is λ1 + … + λ5?'], 5, 0,
    ['Σλk = tr(R) = somme des diagonales = 1 + 1 + … + 1 = **p = 5** (chaque Zj a une variance 1).', 'Σλk = tr(R) = p = **5**.', 'Σλk = tr(R) = p = **5**.'], { '1': ["C'est la diagonale d'un seul terme, pas la somme.", 'Hadi ghir wa7da.', 'That is one diagonal term.'], '100': ['100 % est le pourcentage total, pas la somme des λ.', '100 % pourcentage.', '100 % is the percentage.'] }, ['acp', 'trace']),
  num('acp-04', 2, ['ACP normée, p = 4, λ1 = 2,6. Quel pourcentage d\'inertie porte l\'axe 1 ? (en %)', 'ACP normée, p = 4, λ1 = 2,6. Ch7al % d\'inertie f axe 1 ?', 'Normed PCA, p = 4, λ1 = 2.6. Percentage of inertia on axis 1?'], 65, 0.1,
    ['Inertie totale = p = 4. Part de l\'axe 1 = λ1/p = 2,6/4 = 0,65 = **65 %**.', '2,6/4 = **65 %**.', '2.6/4 = **65 %**.'], { '26': ['On divise par p = 4, pas par 10.', 'T9sem 3la p = 4.', 'Divide by p = 4.'], '2.6': ['Il faut diviser par l\'inertie totale p.', 'T9sem 3la p.', 'Divide by p.'] }, ['acp', 'inertie']),
  single('acp-05', 2, ['Pourquoi toutes les valeurs propres de R sont-elles **≥ 0** ?', '3lach kolchi valeurs propres dyal R **≥ 0** ?', 'Why are all eigenvalues of R **≥ 0**?'],
    [['Car aᵀRa est la variance de Za, donc ≥ 0 pour tout a', '7it aᵀRa = variance dyal Za, dima ≥ 0', 'Because aᵀRa is the variance of Za, so ≥ 0'], ['Car R contient des 1 sur la diagonale', '7it R fiha 1 f diagonale', 'Because R has 1s on the diagonal'], ['Car les corrélations sont positives', '7it corrélations positives', 'Because correlations are positive'], ['Car R est inversible', '7it R inversible', 'Because R is invertible']], 0,
    ['aᵀRa = (1/n)‖Za‖² = Var(Za) ≥ 0 (R semi-définie positive). Pour un vecteur propre unitaire u : uᵀRu = λ uᵀu = λ, donc λ ≥ 0.', 'aᵀRa = Var(Za) ≥ 0 ; u propre → λ = uᵀRu ≥ 0.', 'aᵀRa = Var(Za) ≥ 0; for an eigenvector λ = uᵀRu ≥ 0.'],
    [['La diagonale ne suffit pas à dire le signe des valeurs propres.', 'Diagonale ma katkfich.', 'The diagonal is not enough.'], ['Des corrélations peuvent être négatives.', 'Corrélations momkin négatives.', 'Correlations can be negative.'], ['R peut être non inversible (λ = 0) ; ça ne prouve pas λ ≥ 0.', 'R momkin machi inversible.', 'R may be singular; it does not prove λ ≥ 0.']], ['acp', 'sdp']),
  single('acp-06', 3, ['Le premier axe u1 maximise uᵀRu sous uᵀu = 1. Le lagrangien donne :', 'Axe 1 u1 kaykbbar uᵀRu b uᵀu = 1. Lagrangien kay3ti :', 'Axis 1 maximises uᵀRu with uᵀu = 1. The Lagrangian gives:'],
    [['Ru = µu : u est vecteur propre et le maximum vaut λ1', 'Ru = µu : u vecteur propre w max = λ1', 'Ru = µu: u is an eigenvector and the max is λ1'], ['Ru = 0', 'Ru = 0', 'Ru = 0'], ['u = (1, 1, …, 1)', 'u = (1, …, 1)', 'u = (1, …, 1)'], ['Le maximum vaut p', 'Max = p', 'The max is p']], 0,
    ['∂L/∂u = 2Ru − 2µu = 0 ⇒ Ru = µu. Alors uᵀRu = µ uᵀu = µ : la valeur atteinte est une valeur propre ; la plus grande possible est **λ1**.', 'Ru = µu → uᵀRu = µ → max = **λ1**.', 'Ru = µu → uᵀRu = µ → max = **λ1**.'],
    [['Ru = 0 donnerait une variance nulle : c\'est le minimum possible.', 'Ru = 0 → variance 0.', 'Ru = 0 gives zero variance.'], ['Ce vecteur n\'est même pas unitaire en général.', 'Machi unitaire.', 'Not even unit-norm.'], ['p est la somme de toutes les λ, pas le maximum d\'une seule.', 'p = Σλ.', 'p is the sum of all λ.']], ['acp', 'lagrange']),
  num('acp-07', 2, ['Deux variables avec r = 0,8. Que vaut λ1 de l\'ACP normée ?', 'Jouj variables b r = 0,8. Ch7al λ1 ?', 'Two variables with r = 0.8. What is λ1?'], 1.8, 0.001,
    ['R = [[1, r], [r, 1]] : det(R − λI) = (1 − λ)² − r² = 0 ⇒ λ = 1 ± r. λ1 = 1 + 0,8 = **1,8** (et λ2 = 0,2).', 'λ = 1 ± r → λ1 = **1,8**.', 'λ = 1 ± r → λ1 = **1.8**.'], { '0.8': ['C\'est r, il faut ajouter 1.', 'Zid 1.', 'Add 1.'], '0.2': ['C\'est λ2 = 1 − r.', 'Hadi λ2.', 'That is λ2.'] }, ['acp', '2var']),
  num('acp-08', 2, ['Deux variables avec r = 0,8 : pourcentage d\'inertie de l\'axe 1 ? (en %)', 'r = 0,8 : ch7al % f axe 1 ?', 'r = 0.8: inertia of axis 1 (%)?'], 90, 0.1,
    ['λ1/p = 1,8/2 = **90 %** : avec deux variables très corrélées, un seul axe résume presque tout.', '1,8/2 = **90 %**.', '1.8/2 = **90 %**.'], { '80': ['80 = r × 100 ; la part est (1 + r)/2.', '(1 + r)/2.', '(1 + r)/2.'] }, ['acp', '2var']),
  single('acp-09', 2, ['Deux variables, r > 0. Le premier vecteur propre u1 est :', 'Jouj variables, r > 0. u1 howa :', 'Two variables, r > 0. The first eigenvector u1 is:'],
    [['(1/√2)(1, 1)', '(1/√2)(1, 1)', '(1/√2)(1, 1)'], ['(1/√2)(1, −1)', '(1/√2)(1, −1)', '(1/√2)(1, −1)'], ['(1, 0)', '(1, 0)', '(1, 0)'], ['(r, 1)', '(r, 1)', '(r, 1)']], 0,
    ['R − (1 + r)I = [[−r, r], [r, −r]] ⇒ u1 ∝ (1, 1), normé : (1/√2)(1, 1). F1 = (Z1 + Z2)/√2 : « la taille commune » des deux variables. Ce résultat **ne dépend pas de r**.', 'u1 = (1/√2)(1, 1) → F1 = (Z1 + Z2)/√2.', 'u1 = (1/√2)(1, 1) → F1 = (Z1 + Z2)/√2.'],
    [['C\'est u2 (associé à 1 − r) si r > 0.', 'Hadi u2.', 'That is u2.'], ['Ce serait le cas seulement si r = 0 (aucune direction privilégiée).', 'Ghir ila r = 0.', 'Only if r = 0.'], ['Pas un vecteur propre de R, ni unitaire.', 'Machi vecteur propre.', 'Not an eigenvector.']], ['acp', '2var']),
  num('acp-10', 3, ['λ1 = 2,25 et u1 a pour 2ᵉ coordonnée u21 = 0,6. Que vaut Corr(X2, F1) ?', 'λ1 = 2,25, u21 = 0,6. Ch7al Corr(X2, F1) ?', 'λ1 = 2.25, u21 = 0.6. Corr(X2, F1)?'], 0.9, 0.001,
    ['Corr(Xj, Fk) = √λk · ujk = √2,25 × 0,6 = 1,5 × 0,6 = **0,9** : X2 est très bien représentée par l\'axe 1.', '√2,25 × 0,6 = **0,9**.', '√2.25 × 0.6 = **0.9**.'], { '1.35': ['Tu as pris λ1 au lieu de √λ1.', 'Khass √λ1.', 'Use √λ1.'], '0.6': ['Il manque le facteur √λ1.', 'Na9es √λ1.', 'Missing √λ1.'] }, ['acp', 'cercle']),
  multi('acp-11', 3, ['Cochez les égalités **vraies** pour une ACP normée (Fk = Zuk) :', 'Khtar les égalités **s7i7in** (Fk = Zuk) :', 'Tick the **true** equalities (Fk = Zuk):'],
    [['Var(Fk) = λk', 'Var(Fk) = λk', 'Var(Fk) = λk'], ['Cov(Fk, Fℓ) = 0 pour k ≠ ℓ', 'Cov(Fk, Fℓ) = 0 ila k ≠ ℓ', 'Cov(Fk, Fℓ) = 0 for k ≠ ℓ'], ['Σk Corr²(Xj, Fk) = 1', 'Σk Corr²(Xj, Fk) = 1', 'Σk Corr²(Xj, Fk) = 1'], ['Moyenne de Fk = λk', 'Moyenne Fk = λk', 'Mean of Fk = λk'], ['Σj Corr²(Xj, Fk) = 1', 'Σj Corr²(Xj, Fk) = 1', 'Σj Corr²(Xj, Fk) = 1']], [0, 1, 2],
    ['Var(Fk) = ukᵀRuk = λk ; les uk orthonormés donnent Cov = 0 ; sommer sur les axes donne 1 (cercle de rayon 1). La moyenne de Fk est **0** et Σj Corr² vaut **λk**.', 'Var = λk, Cov = 0, Σk Corr² = 1 ; moyenne 0, Σj Corr² = λk.', 'Var = λk, Cov = 0, Σk Corr² = 1; mean 0, Σj Corr² = λk.'],
    [['Fk est de moyenne **nulle** (Z est centrée).', 'Moyenne = 0.', 'Mean is 0.'], ['Sommer sur les **variables** donne λk, pas 1.', 'Σj = λk.', 'Summing over variables gives λk.']], ['acp', 'Fk']),
  single('acp-12', 2, ['CTRik = Fik²/(nλk). Que vaut Σi CTRik (somme sur les individus) ?', 'CTRik = Fik²/(nλk). Ch7al Σi CTRik ?', 'CTRik = Fik²/(nλk). What is Σi CTRik?'],
    [['1', '1', '1'], ['λk', 'λk', 'λk'], ['n', 'n', 'n'], ['p', 'p', 'p']], 0,
    ['Σi Fik² = n·Var(Fk) = nλk (Fk centrée), donc Σi CTRik = nλk/(nλk) = **1** : les contributions se partagent 100 % de l\'axe.', 'Σ Fik² = nλk → Σ CTR = **1**.', 'Σ Fik² = nλk → Σ CTR = **1**.'],
    [['λk est la variance de l\'axe, le CTR est déjà divisé par nλk.', 'Deja m9soum 3la nλk.', 'Already divided by nλk.'], ['n est le nombre d\'individus.', 'n = 3adad individus.', 'n is the number of individuals.'], ['p est l\'inertie totale.', 'p = inertie totale.', 'p is total inertia.']], ['acp', 'ctr'])
];

export const exercises = [
  ex('acp-x1', 3, ['ACP à deux variables (calcul complet à la main)', 'ACP b jouj variables (7sab kamel b lyed)', 'PCA with two variables (full computation by hand)'],
    ['Deux variables centrées-réduites Z1, Z2 de corrélation r = 0,6 (n individus). 1) Écrire R et calculer ses valeurs propres. 2) Trouver u1 et u2 unitaires. 3) Écrire F1 et F2 en fonction de Z1, Z2 et vérifier Var(F1) = λ1. 4) Pourcentage d\'inertie de chaque axe. 5) Corr(X1, F1) et Corr(X1, F2) ; vérifier que la somme des carrés vaut 1.',
     'Jouj variables Z1, Z2 b r = 0,6. 1) Kteb R w 7seb valeurs propres. 2) L9a u1, u2 unitaires. 3) Kteb F1, F2 b Z1, Z2 w t2akked Var(F1) = λ1. 4) % d\'inertie. 5) Corr(X1, F1), Corr(X1, F2) ; majmou3 morabba3at = 1.',
     'Two standardised variables with r = 0.6. 1) Write R and its eigenvalues. 2) Unit eigenvectors. 3) F1, F2 in terms of Z1, Z2; check Var(F1) = λ1. 4) Inertia of each axis. 5) Corr(X1, F1), Corr(X1, F2); check the squares sum to 1.'],
    [['det(R − λI) = (1 − λ)² − r².', 'det(R − λI) = (1 − λ)² − r².', 'det(R − λI) = (1 − λ)² − r².'], ['Var(aZ1 + bZ2) = a² + b² + 2ab·r.', 'Var(aZ1 + bZ2) = a² + b² + 2abr.', 'Var(aZ1 + bZ2) = a² + b² + 2abr.']],
    [{ t: ['1) R et λ', '1) R w λ', '1) R and λ'], b: ['R = [[1 ; 0,6], [0,6 ; 1]]. (1 − λ)² = 0,36 ⇒ 1 − λ = ±0,6 ⇒ **λ1 = 1,6**, **λ2 = 0,4**. Vérification : λ1 + λ2 = 2 = p.', 'λ1 = 1,6 ; λ2 = 0,4 ; somme = 2 = p.', 'λ1 = 1.6; λ2 = 0.4; sum = 2 = p.'], tex: R`\det(R-\lambda I) = (1-\lambda)^2 - 0{,}36 = 0 \Rightarrow \lambda = 1 \pm 0{,}6` },
     { t: ['2) Vecteurs propres', '2) Vecteurs propres', '2) Eigenvectors'], b: ['(R − 1,6 I)u = 0 ⇒ −0,6 u1 + 0,6 u2 = 0 ⇒ u1 = u2 ⇒ **u1 = (1/√2)(1, 1)**. De même **u2 = (1/√2)(1, −1)**. Ils sont orthogonaux et de norme 1.', 'u1 = (1/√2)(1, 1) ; u2 = (1/√2)(1, −1).', 'u1 = (1/√2)(1, 1); u2 = (1/√2)(1, −1).'] },
     { t: ['3) Composantes', '3) Composantes', '3) Components'], b: ['F1 = (Z1 + Z2)/√2 ; F2 = (Z1 − Z2)/√2. Var(F1) = ½(1 + 1 + 2 × 0,6) = ½ × 3,2 = **1,6 = λ1** ✓ ; Var(F2) = ½(2 − 1,2) = **0,4 = λ2** ✓.', 'Var(F1) = 1,6 ✓ ; Var(F2) = 0,4 ✓.', 'Var(F1) = 1.6 ✓; Var(F2) = 0.4 ✓.'], tex: R`\mathrm{Var}(F_1) = \tfrac12\big(\mathrm{Var}Z_1 + \mathrm{Var}Z_2 + 2\,\mathrm{Cov}(Z_1,Z_2)\big) = \tfrac12(2 + 1{,}2) = 1{,}6` },
     { t: ['4) Inertie', '4) Inertie', '4) Inertia'], b: ['Axe 1 : 1,6/2 = **80 %** ; axe 2 : 0,4/2 = **20 %**.', 'Axe 1 : **80 %** ; axe 2 : **20 %**.', 'Axis 1: **80 %**; axis 2: **20 %**.'] },
     { t: ['5) Cercle des corrélations', '5) Cercle des corrélations', '5) Correlation circle'], b: ['Corr(X1, F1) = √1,6 × 1/√2 = √0,8 ≈ **0,894** ; Corr(X1, F2) = √0,4 × 1/√2 = √0,2 ≈ **0,447**. 0,8 + 0,2 = **1** ✓ : X1 est sur le cercle de rayon 1.', '√0,8 ≈ 0,894 ; √0,2 ≈ 0,447 ; 0,8 + 0,2 = 1 ✓.', '√0.8 ≈ 0.894; √0.2 ≈ 0.447; 0.8 + 0.2 = 1 ✓.'], tex: R`\mathrm{Corr}(X_j,F_k) = \sqrt{\lambda_k}\,u_{jk}` }],
    ['λ = 1 ± r = 1,6 et 0,4 ; u1 = (1, 1)/√2, u2 = (1, −1)/√2 ; F1 = (Z1 + Z2)/√2 ; 80 % / 20 % ; Corr(X1, F1) ≈ 0,894, Corr(X1, F2) ≈ 0,447.', 'λ = 1,6 / 0,4 ; 80 % / 20 % ; Corr ≈ 0,894 / 0,447.', 'λ = 1.6 / 0.4; 80 % / 20 %; Corr ≈ 0.894 / 0.447.'],
    [['Oublier de normer les vecteurs propres (prendre (1, 1) au lieu de (1, 1)/√2).', 'Nsiti tnormi : (1, 1)/√2.', 'Forgetting to normalise: (1, 1)/√2.'], ['Diviser λ1 par 100 au lieu de p pour l\'inertie.', 'T9sem 3la p machi 100.', 'Divide by p, not 100.']]),
  ex('acp-x2', 3, ['Démontrer les propriétés des composantes Fk', 'Bayyen les propriétés dyal Fk', 'Prove the properties of the components Fk'],
    ['Z centrée-réduite (n × p), R = (1/n)ZᵀZ, uk vecteurs propres orthonormés de R (Ruk = λk uk), Fk = Zuk. Démontrer : 1) Fk est de moyenne nulle ; 2) Var(Fk) = λk ; 3) Cov(Fk, Fℓ) = 0 si k ≠ ℓ ; 4) Corr(Xj, Fk) = √λk ujk ; 5) Σk Corr²(Xj, Fk) = 1 et Σj Corr²(Xj, Fk) = λk.',
     'Z centrée-réduite, R = (1/n)ZᵀZ, Ruk = λk uk (uk orthonormés), Fk = Zuk. Bayyen : 1) moyenne Fk = 0 ; 2) Var(Fk) = λk ; 3) Cov(Fk, Fℓ) = 0 ; 4) Corr(Xj, Fk) = √λk ujk ; 5) Σk Corr² = 1 w Σj Corr² = λk.',
     'Z standardised, R = (1/n)ZᵀZ, Ruk = λk uk (orthonormal), Fk = Zuk. Prove: 1) mean of Fk is 0; 2) Var(Fk) = λk; 3) Cov(Fk, Fℓ) = 0; 4) Corr(Xj, Fk) = √λk ujk; 5) Σk Corr² = 1 and Σj Corr² = λk.'],
    [['Fk est centrée, donc Var(Fk) = (1/n)FkᵀFk.', 'Fk centrée → Var = (1/n)FkᵀFk.', 'Fk is centred so Var = (1/n)FkᵀFk.'], ['Cov(Zj, Fk) = (1/n)ZjᵀZuk = (Ruk)j.', 'Cov(Zj, Fk) = (Ruk)j.', 'Cov(Zj, Fk) = (Ruk)j.']],
    [{ t: ['1) Moyenne', '1) Moyenne', '1) Mean'], b: ['F̄k = (1/n)Σi Σj zij ujk = Σj ujk · z̄j = 0 car chaque colonne de Z est de moyenne nulle.', 'F̄k = Σj ujk z̄j = 0.', 'F̄k = Σj ujk z̄j = 0.'] },
     { t: ['2) Variance', '2) Variance', '2) Variance'], b: ['Var(Fk) = (1/n)FkᵀFk = ukᵀ((1/n)ZᵀZ)uk = ukᵀRuk = ukᵀ(λk uk) = λk ukᵀuk = λk.', 'Var(Fk) = ukᵀRuk = λk.', 'Var(Fk) = ukᵀRuk = λk.'], tex: R`\mathrm{Var}(F_k) = \tfrac1n F_k^\top F_k = u_k^\top R\,u_k = \lambda_k` },
     { t: ['3) Covariance', '3) Covariance', '3) Covariance'], b: ['Cov(Fk, Fℓ) = (1/n)FkᵀFℓ = ukᵀRuℓ = λℓ ukᵀuℓ = 0 car uk ⊥ uℓ.', 'Cov = λℓ ukᵀuℓ = 0.', 'Cov = λℓ ukᵀuℓ = 0.'] },
     { t: ['4) Corrélation variable-axe', '4) Corrélation variable-axe', '4) Variable-axis correlation'], b: ['Corr(Xj, Fk) = Corr(Zj, Fk) (changement affine, a > 0). Cov(Zj, Fk) = (1/n)ZjᵀZuk = (Ruk)j = λk ujk. On divise par σ(Zj)·σ(Fk) = 1 × √λk : Corr = λk ujk/√λk = √λk ujk.', 'Cov = λk ujk ; ÷ √λk → √λk ujk.', 'Cov = λk ujk; ÷ √λk → √λk ujk.'], tex: R`\mathrm{Corr}(X_j,F_k) = \frac{\lambda_k u_{jk}}{1\cdot\sqrt{\lambda_k}} = \sqrt{\lambda_k}\,u_{jk}` },
     { t: ['5) Les deux sommes', '5) Jouj majmou3at', '5) The two sums'], b: ['Σk λk ujk² = (U Λ Uᵀ)jj = Rjj = 1 (somme sur les axes). Σj λk ujk² = λk Σj ujk² = λk ‖uk‖² = λk (somme sur les variables).', 'Σk = Rjj = 1 ; Σj = λk‖uk‖² = λk.', 'Σk = Rjj = 1; Σj = λk‖uk‖² = λk.'] }],
    ['F̄k = 0 ; Var(Fk) = λk ; Cov(Fk, Fℓ) = 0 ; Corr(Xj, Fk) = √λk ujk ; Σk Corr² = 1 (cercle de rayon 1), Σj Corr² = λk.', 'Var = λk ; Cov = 0 ; Corr = √λk ujk ; Σk = 1, Σj = λk.', 'Var = λk; Cov = 0; Corr = √λk ujk; Σk = 1, Σj = λk.'],
    [['Écrire Var(Fk) = λk² (oublier que ukᵀuk = 1 donne λk).', 'Machi λk² : λk.', 'Not λk²: λk.'], ['Confondre les deux sommes : sur k → 1, sur j → λk.', 'Σk → 1 ; Σj → λk.', 'Over k → 1; over j → λk.']]),
  ex('acp-x3', 3, ['ACP à trois variables : lire les résultats', 'ACP b 3 variables : 9ra les résultats', 'PCA with three variables: reading the results'],
    ['Une ACP normée sur p = 3 variables donne λ1 = 2,1 et λ2 = 0,6, et u1 = (0,60 ; 0,58 ; 0,55). 1) Trouver λ3. 2) Pourcentages d\'inertie et inertie cumulée des deux premiers axes. 3) Combien d\'axes garder (critère de Kaiser λ > 1 et règle du coude) ? 4) Calculer Corr(Xj, F1) pour j = 1, 2, 3 et interpréter l\'axe 1.',
     'ACP normée, p = 3 : λ1 = 2,1, λ2 = 0,6, u1 = (0,60 ; 0,58 ; 0,55). 1) L9a λ3. 2) % d\'inertie w cumul. 3) Ch7al d axes nkhalliw (Kaiser λ > 1, coude) ? 4) Corr(Xj, F1) w interprétation dyal axe 1.',
     'Normed PCA, p = 3: λ1 = 2.1, λ2 = 0.6, u1 = (0.60; 0.58; 0.55). 1) λ3. 2) Inertia percentages and cumulative. 3) How many axes (Kaiser λ > 1, elbow)? 4) Corr(Xj, F1) and interpretation of axis 1.'],
    [['Σλk = p.', 'Σλk = p.', 'Σλk = p.'], ['Corr(Xj, F1) = √λ1 · uj1.', 'Corr = √λ1 uj1.', 'Corr = √λ1 uj1.']],
    [{ t: ['1) λ3', '1) λ3', '1) λ3'], b: ['λ1 + λ2 + λ3 = 3 ⇒ λ3 = 3 − 2,1 − 0,6 = **0,3**.', 'λ3 = **0,3**.', 'λ3 = **0.3**.'] },
     { t: ['2) Inertie', '2) Inertie', '2) Inertia'], b: ['Axe 1 : 2,1/3 = **70 %** ; axe 2 : 0,6/3 = **20 %** ; axe 3 : **10 %**. Cumul des deux premiers : **90 %** : le plan (F1, F2) résume 90 % de l\'information.', '70 % ; 20 % ; 10 % ; cumul 90 %.', '70 %; 20 %; 10 %; cumulative 90 %.'] },
     { t: ['3) Nombre d\'axes', '3) 3adad axes', '3) Number of axes'], b: ['Kaiser (ACP normée) : garder λ > 1 (plus qu\'une variable initiale) → **1 axe**. Coude : grosse chute entre λ1 et λ2 puis petite → 1 axe, ou 2 si on veut un plan à 90 %.', 'Kaiser → 1 axe ; coude → 1 (wla 2 l plan).', 'Kaiser → 1 axis; elbow → 1 (or 2 for a plane).'] },
     { t: ['4) Interprétation', '4) Interprétation', '4) Interpretation'], b: ['√2,1 ≈ 1,449 : Corr ≈ 1,449 × 0,60 ≈ **0,87** ; 1,449 × 0,58 ≈ **0,84** ; 1,449 × 0,55 ≈ **0,80**. Les trois variables sont fortement et positivement liées à F1 : c\'est un **axe de « taille »** (effet global) qui oppose les individus qui ont des valeurs élevées partout à ceux qui ont des valeurs faibles partout.', 'Corr ≈ 0,87 ; 0,84 ; 0,80 → axe de « taille ».', 'Corr ≈ 0.87; 0.84; 0.80 → a "size" axis.'] }],
    ['λ3 = 0,3 ; 70 % / 20 % / 10 % (cumul 90 %) ; Kaiser : 1 axe ; Corr(Xj, F1) ≈ 0,87 / 0,84 / 0,80 → axe de taille.', 'λ3 = 0,3 ; 90 % ; 1 axe ; axe de taille.', 'λ3 = 0.3; 90 %; 1 axis; size axis.'],
    [['Diviser λ par 100 au lieu de p.', 'T9sem 3la p.', 'Divide by p.'], ['Oublier le √λ1 dans la corrélation.', 'Nsiti √λ1.', 'Forgetting √λ1.']])
];

export const flashcards = [];
export const reference = [];

export const chapter: Chapter = {
  id: 'acp',
  module: 'data',
  order: 6.8,
  title: L(['ACP normée — démonstrations, ACP à deux et trois variables', 'ACP normée — démonstrations, ACP b jouj w tlata variables', 'Normed PCA — proofs, PCA with two and three variables']),
  summary: L(['Le TD de Pr. A. Fadil expliqué : préparation des données (centrer, réduire, R = (1/n)ZᵀZ), propriétés de R, construction des axes par le lagrangien, composantes principales, cercle des corrélations, contributions et cos². Puis l\'ACP à deux variables calculée à la main et la lecture d\'une ACP à trois variables.', 'TD dyal Pr. A. Fadil mcherre7 : préparation (centrer, réduire, R), propriétés dyal R, axes b lagrangien, composantes, cercle des corrélations, CTR w cos². W ACP b jouj variables b lyed w ACP b 3 variables.', 'Pr. A. Fadil\'s tutorial explained: data preparation (centre, scale, R = (1/n)ZᵀZ), properties of R, axes via the Lagrangian, principal components, correlation circle, contributions and cos². Then 2-variable PCA by hand and reading a 3-variable PCA.']),
  estimatedMinutes: 70,
  sections: [
    key(['1. **Centrer-réduire** : zij = (xij − x̄j)/σj → chaque Zj a moyenne 0, variance 1, et ne dépend plus des unités.\n2. **R = (1/n) ZᵀZ** = matrice des corrélations : symétrique, semi-définie positive, diagonale de 1 → **λk ≥ 0** et **Σλk = p**.\n3. **Axe k** = vecteur propre uk de R (lagrangien) ; **Fk = Z uk** : moyenne 0, **Var(Fk) = λk**, Fk non corrélées entre elles.\n4. **Cercle** : Corr(Xj, Fk) = **√λk · ujk** ; Σk Corr² = 1 (rayon 1), Σj Corr² = λk.\n5. **Individus** : CTRik = Fik²/(nλk) (Σi = 1) ; cos²ik = Fik²/‖zi‖² (Σk = 1).\n6. **2 variables** : λ = 1 ± r, u1 = (1, 1)/√2, u2 = (1, −1)/√2.',
      '1. **Centrer-réduire** : zij = (xij − x̄j)/σj → moyenne 0, variance 1, bla unités.\n2. **R = (1/n) ZᵀZ** = corrélations : symétrique, SDP, diagonale 1 → **λk ≥ 0** w **Σλk = p**.\n3. **Axe k** = vecteur propre uk ; **Fk = Z uk** : moyenne 0, **Var = λk**, non corrélées.\n4. **Cercle** : Corr(Xj, Fk) = **√λk · ujk** ; Σk Corr² = 1, Σj Corr² = λk.\n5. **Individus** : CTR = Fik²/(nλk) (Σi = 1) ; cos² = Fik²/‖zi‖² (Σk = 1).\n6. **2 variables** : λ = 1 ± r, u1 = (1, 1)/√2.',
      '1. **Standardise**: zij = (xij − x̄j)/σj → mean 0, variance 1, unit-free.\n2. **R = (1/n) ZᵀZ** = correlation matrix: symmetric, PSD, unit diagonal → **λk ≥ 0** and **Σλk = p**.\n3. **Axis k** = eigenvector uk; **Fk = Z uk**: mean 0, **Var = λk**, uncorrelated.\n4. **Circle**: Corr(Xj, Fk) = **√λk · ujk**; Σk Corr² = 1, Σj Corr² = λk.\n5. **Individuals**: CTR = Fik²/(nλk) (Σi = 1); cos² = Fik²/‖zi‖² (Σk = 1).\n6. **2 variables**: λ = 1 ± r, u1 = (1, 1)/√2.']),
    plain(['L\'ACP cherche les **directions** où le nuage de points est le plus étalé. On les obtient en diagonalisant R : chaque valeur propre λk dit **combien d\'information** (variance) porte l\'axe k, et le vecteur propre uk dit **comment** l\'axe mélange les variables.', 'ACP kat9elleb 3la **directions** fin nuage mfrr9 ktar. Kanl9awhom b diagonalisation dyal R : λk = **ch7al d information** f axe k, w uk = **kifach** axe kaykhallet variables.', 'PCA looks for the **directions** where the cloud is most spread out. Diagonalising R gives them: λk says **how much information** axis k carries, uk says **how** it mixes the variables.']),
    table([['Objet', 'Objet', 'Object'], ['Formule', 'Formule', 'Formula'], ['Taille', 'Taille', 'Size'], ['Rôle', 'Dour', 'Role']], [
      [['Données centrées', 'Données centrées', 'Centred data'], '$x^{(c)}_{ij} = x_{ij} - \\bar x_j$', 'n × p', ['Colonnes de somme nulle', 'Colonnes majmou3ha 0', 'Zero-sum columns']],
      [['Données centrées-réduites', 'Centrées-réduites', 'Standardised data'], '$z_{ij} = \\frac{x_{ij} - \\bar x_j}{\\sigma_j}$', 'n × p', ['Moyenne 0, variance 1', 'Moyenne 0, variance 1', 'Mean 0, variance 1']],
      [['Matrice des corrélations', 'Matrice des corrélations', 'Correlation matrix'], '$R = \\frac1n Z^\\top Z$', 'p × p', ['Ce qu\'on diagonalise', 'Li kandiagonalisiw', 'What we diagonalise']],
      [['Composante principale', 'Composante principale', 'Principal component'], '$F_k = Z u_k$', 'n × 1', ['Coordonnées des individus sur l\'axe k', 'Coordonnées dyal individus 3la axe k', 'Coordinates on axis k']]
    ]),

    // ------------------------------------------------------------------ Partie A
    h(['Partie A — Préparation des données', 'Partie A — Préparation des données', 'Part A — Data preparation']),
    def(['Notations : X (n individus × p variables), x̄j = (1/n)Σi xij, **σj² = Var(Xj) = (1/n)Σi (xij − x̄j)²** (variance en 1/n en ACP), Xc = données centrées, Z = données centrées-réduites, zij = (xij − x̄j)/σj.', 'Notations : X (n × p), x̄j moyenne, **σj² = (1/n)Σ(xij − x̄j)²** (b 1/n f ACP), Xc centrées, Z centrées-réduites.', 'Notation: X (n × p), x̄j mean, **σj² = (1/n)Σ(xij − x̄j)²** (1/n in PCA), Xc centred, Z standardised.']),
    proof(['Q1 (a) — Chaque colonne de Xc est de somme nulle', 'Q1 (a) — Kol colonne dyal Xc majmou3ha 0', 'Q1 (a) — Each column of Xc sums to zero'], [
      { t: ['Calcul', '7sab', 'Computation'], b: ['On sépare la somme et on utilise Σi xij = n x̄j.', 'Nfer9ou somme w Σi xij = n x̄j.', 'Split the sum and use Σi xij = n x̄j.'], tex: R`\sum_{i=1}^n x^{(c)}_{ij} = \sum_{i=1}^n x_{ij} - n\,\bar x_j = n\bar x_j - n\bar x_j = 0` }
    ]),
    proof(['Q1 (b) — Var(aXj + b) = a² Var(Xj)', 'Q1 (b) — Var(aXj + b) = a² Var(Xj)', 'Q1 (b) — Var(aXj + b) = a² Var(Xj)'], [
      { t: ['Moyenne', 'Moyenne', 'Mean'], b: ['La moyenne est linéaire : la moyenne de aXj + b vaut a x̄j + b.', 'Moyenne linéaire : a x̄j + b.', 'The mean is linear: a x̄j + b.'] },
      { t: ['Écarts', 'Écarts', 'Deviations'], b: ['Chaque écart devient (a xij + b) − (a x̄j + b) = a(xij − x̄j) : le b disparaît.', 'Écart = a(xij − x̄j) : b kaymchi.', 'Each deviation is a(xij − x̄j): b vanishes.'] },
      { t: ['Variance', 'Variance', 'Variance'], b: ['On met au carré : a² sort de la somme.', 'Morabba3 → a² kaykhrej.', 'Squaring brings out a².'], tex: R`\mathrm{Var}(aX_j+b) = \frac1n\sum_i a^2 (x_{ij}-\bar x_j)^2 = a^2\,\mathrm{Var}(X_j)` }
    ]),
    proof(['Q1 (c) — Chaque Zj a une moyenne 0 et une variance 1', 'Q1 (c) — Zj : moyenne 0, variance 1', 'Q1 (c) — Each Zj has mean 0 and variance 1'], [
      { t: ['Écriture affine', 'Écriture affine', 'Affine form'], b: ['Zj = aXj + b avec a = 1/σj et b = −x̄j/σj.', 'Zj = aXj + b, a = 1/σj, b = −x̄j/σj.', 'Zj = aXj + b with a = 1/σj, b = −x̄j/σj.'] },
      { t: ['Moyenne', 'Moyenne', 'Mean'], b: ['a x̄j + b = x̄j/σj − x̄j/σj = 0 (c\'est aussi Q1 (a) divisée par σj).', 'a x̄j + b = 0.', 'a x̄j + b = 0.'] },
      { t: ['Variance', 'Variance', 'Variance'], b: ['Par Q1 (b) : Var(Zj) = (1/σj²)·σj² = 1.', 'Q1 (b) : (1/σj²)σj² = 1.', 'By Q1 (b): (1/σj²)σj² = 1.'], tex: R`\mathrm{Var}(Z_j) = \frac{1}{\sigma_j^2}\,\mathrm{Var}(X_j) = 1` }
    ]),
    proof(['Q2 — Cov(Xj, Xℓ) = (1/n)Σ xij xiℓ − x̄j x̄ℓ = (1/n)Σ x(c)ij x(c)iℓ', 'Q2 — Formule dyal covariance', 'Q2 — Covariance formula'], [
      { t: ['Définition', 'Ta3rif', 'Definition'], b: ['Cov(Xj, Xℓ) = (1/n)Σi (xij − x̄j)(xiℓ − x̄ℓ) = (1/n)Σi x(c)ij x(c)iℓ : c\'est déjà la deuxième égalité.', 'Ta3rif = (1/n)Σ x(c)ij x(c)iℓ.', 'By definition = (1/n)Σ x(c)ij x(c)iℓ.'] },
      { t: ['Développer', 'Nfer9ou', 'Expand'], b: ['On développe le produit et on utilise Σi xij = n x̄j.', 'Nfer9ou produit, Σ xij = n x̄j.', 'Expand and use Σ xij = n x̄j.'], tex: R`\frac1n\sum_i\big(x_{ij}x_{i\ell} - \bar x_\ell x_{ij} - \bar x_j x_{i\ell} + \bar x_j\bar x_\ell\big) = \frac1n\sum_i x_{ij}x_{i\ell} - \bar x_j\bar x_\ell - \bar x_j\bar x_\ell + \bar x_j\bar x_\ell` },
      { t: ['Conclusion', 'Conclusion', 'Conclusion'], b: ['Il reste (1/n)Σ xij xiℓ − x̄j x̄ℓ : « moyenne des produits moins produit des moyennes ».', '« moyenne produits − produit moyennes ».', '"mean of products minus product of means".'] }
    ]),
    proof(['Q3 (a) — rjℓ = Cov(Zj, Zℓ) puis R = (1/n) ZᵀZ', 'Q3 (a) — rjℓ = Cov(Zj, Zℓ) w R = (1/n) ZᵀZ', 'Q3 (a) — rjℓ = Cov(Zj, Zℓ) and R = (1/n) ZᵀZ'], [
      { t: ['Corrélation', 'Corrélation', 'Correlation'], b: ['Les Zj sont centrées, donc Cov(Zj, Zℓ) = (1/n)Σ zij ziℓ.', 'Zj centrées → Cov = (1/n)Σ zij ziℓ.', 'Zj centred → Cov = (1/n)Σ zij ziℓ.'], tex: R`\mathrm{Cov}(Z_j,Z_\ell) = \frac1n\sum_i \frac{x_{ij}-\bar x_j}{\sigma_j}\cdot\frac{x_{i\ell}-\bar x_\ell}{\sigma_\ell} = \frac{\mathrm{Cov}(X_j,X_\ell)}{\sigma_j\sigma_\ell} = r_{j\ell}` },
      { t: ['Écriture matricielle', 'Écriture matricielle', 'Matrix form'], b: ['Le terme (j, ℓ) de ZᵀZ est Σi zij ziℓ (colonne j · colonne ℓ). Donc (1/n)ZᵀZ a pour terme (j, ℓ) exactement rjℓ : **R = (1/n) ZᵀZ**.', '(ZᵀZ)jℓ = Σi zij ziℓ → R = (1/n)ZᵀZ.', '(ZᵀZ)jℓ = Σi zij ziℓ → R = (1/n)ZᵀZ.'] }
    ]),
    proof(['Q3 (b) — Changement d\'unité', 'Q3 (b) — Tbdil dyal unité', 'Q3 (b) — Change of unit'], [
      { t: ['a > 0', 'a > 0', 'a > 0'], b: ['Cov(aXj + b, Xℓ) = a Cov(Xj, Xℓ) et σ(aXj + b) = |a| σj. Donc r devient a Cov/(|a| σj σℓ) = **rjℓ** si a > 0.', 'Cov × a, σ × |a| → r nefsha ila a > 0.', 'Cov × a, σ × |a| → r unchanged if a > 0.'], tex: R`r(aX_j+b,\,X_\ell) = \frac{a}{|a|}\,r_{j\ell}` },
      { t: ['a < 0', 'a < 0', 'a < 0'], b: ['a/|a| = −1 : la corrélation **change de signe** (même valeur absolue). Dans l\'ACP, la variable est simplement « retournée » : sa flèche pointe à l\'opposé sur le cercle, l\'analyse reste la même.', 'a < 0 → r tbeddel signe ; flèche m9louba.', 'a < 0 → r changes sign; the arrow flips.'] },
      { t: ['Conséquence', 'Natija', 'Consequence'], b: ['Passer des cm aux m (a = 0,01) ou des °C aux °F (a = 1,8, b = 32) ne change pas Z, donc ni R, ni l\'ACP normée : **elle ne dépend pas des unités**. C\'est la raison d\'être de la réduction.', 'cm → m, °C → °F : Z nefsha → ACP normée bla unités.', 'cm → m, °C → °F: Z unchanged → unit-free PCA.'] }
    ]),
    proof(['Q4 — −1 ≤ rjℓ ≤ 1', 'Q4 — −1 ≤ rjℓ ≤ 1', 'Q4 — −1 ≤ rjℓ ≤ 1'], [
      { t: ['Variance d\'une somme', 'Variance dyal somme', 'Variance of a sum'], b: ['Var(Zj ± Zℓ) = Var(Zj) + Var(Zℓ) ± 2 Cov(Zj, Zℓ) = 1 + 1 ± 2rjℓ.', 'Var(Zj ± Zℓ) = 2 ± 2r.', 'Var(Zj ± Zℓ) = 2 ± 2r.'], tex: R`\mathrm{Var}(Z_j \pm Z_\ell) = 2(1 \pm r_{j\ell})` },
      { t: ['Une variance est positive', 'Variance positive', 'A variance is non-negative'], b: ['2(1 + r) ≥ 0 ⇒ r ≥ −1 ; 2(1 − r) ≥ 0 ⇒ r ≤ 1. Donc **−1 ≤ rjℓ ≤ 1**. Égalité r = ±1 ⇔ Zj ∓ Zℓ constante : liaison linéaire parfaite.', 'r ≥ −1 w r ≤ 1.', 'r ≥ −1 and r ≤ 1.'] }
    ]),

    // ------------------------------------------------------------------ Partie B
    h(['Partie B — Propriétés de la matrice R', 'Partie B — Propriétés dyal R', 'Part B — Properties of R']),
    proof(['Q5 — R symétrique et semi-définie positive ⇒ λk ≥ 0', 'Q5 — R symétrique w SDP ⇒ λk ≥ 0', 'Q5 — R symmetric and PSD ⇒ λk ≥ 0'], [
      { t: ['Symétrie', 'Symétrie', 'Symmetry'], b: ['Rᵀ = (1/n)(ZᵀZ)ᵀ = (1/n)ZᵀZ = R (et rjℓ = rℓj).', 'Rᵀ = R.', 'Rᵀ = R.'] },
      { t: ['aᵀRa ≥ 0', 'aᵀRa ≥ 0', 'aᵀRa ≥ 0'], b: ['Pour a ∈ ℝᵖ, on pose la variable combinée Za (n valeurs).', 'Za = combinaison des variables.', 'Let Za be the combined variable.'], tex: R`a^\top R\,a = \frac1n\,a^\top Z^\top Z\,a = \frac1n\,\|Za\|^2 = \mathrm{Var}(Za) \ge 0` },
      { t: ['Interprétation', 'Ma3na', 'Meaning'], b: ['Za = a1Z1 + … + apZp est une nouvelle variable centrée : aᵀRa est **sa variance**, donc jamais négative.', 'aᵀRa = variance dyal Za.', 'aᵀRa is the variance of Za.'] },
      { t: ['Valeurs propres', 'Valeurs propres', 'Eigenvalues'], b: ['Si Ru = λu avec ‖u‖ = 1 : λ = λuᵀu = uᵀRu ≥ 0. Toutes les valeurs propres sont **positives ou nulles** (R symétrique : elles sont réelles et R est diagonalisable en base orthonormée).', 'λ = uᵀRu ≥ 0.', 'λ = uᵀRu ≥ 0.'] }
    ]),
    proof(['Q6 — tr(R) = p et Σλk = p', 'Q6 — tr(R) = p w Σλk = p', 'Q6 — tr(R) = p and Σλk = p'], [
      { t: ['Trace', 'Trace', 'Trace'], b: ['Diagonale de R : rjj = Var(Zj) = 1. Donc tr(R) = 1 + … + 1 = p.', 'rjj = 1 → tr(R) = p.', 'rjj = 1 → tr(R) = p.'] },
      { t: ['Diagonalisation', 'Diagonalisation', 'Diagonalisation'], b: ['R = UΛUᵀ avec U orthogonale (UᵀU = I). Avec tr(AB) = tr(BA) :', 'R = UΛUᵀ, tr(AB) = tr(BA) :', 'R = UΛUᵀ, tr(AB) = tr(BA):'], tex: R`\mathrm{tr}(R) = \mathrm{tr}(U\Lambda U^\top) = \mathrm{tr}(\Lambda U^\top U) = \mathrm{tr}(\Lambda) = \sum_{k=1}^p \lambda_k = p` },
      { t: ['Interprétation', 'Ma3na', 'Meaning'], b: ['L\'**inertie totale** vaut p (chaque variable apporte 1). La part de l\'axe k est **λk/p**.', 'Inertie totale = p ; part axe k = λk/p.', 'Total inertia = p; share of axis k = λk/p.'] }
    ]),
    tip(['Critère de Kaiser (ACP normée) : garder les axes avec **λk > 1**, c\'est-à-dire ceux qui résument plus qu\'une variable initiale à elle seule.', 'Kaiser : nkhalliw axes b **λk > 1** (ktar mn variable wa7da).', 'Kaiser rule: keep axes with **λk > 1**.']),

    // ------------------------------------------------------------------ Partie C
    h(['Partie C — Construction des axes', 'Partie C — Construction des axes', 'Part C — Building the axes']),
    proof(['Q7 (a) — (1/n)Σ(ziᵀu)² = uᵀRu', 'Q7 (a) — (1/n)Σ(ziᵀu)² = uᵀRu', 'Q7 (a) — (1/n)Σ(ziᵀu)² = uᵀRu'], [
      { t: ['Projection', 'Projection', 'Projection'], b: ['ziᵀu est la coordonnée de l\'individu i projeté sur la droite de direction u (‖u‖ = 1). Le vecteur de ces n coordonnées est Zu.', 'ziᵀu = projection dyal individu i 3la u.', 'ziᵀu is the projection of individual i on u.'] },
      { t: ['Calcul', '7sab', 'Computation'], b: ['La somme des carrés des coordonnées est le carré de la norme de Zu.', 'Majmou3 morabba3at = ‖Zu‖².', 'The sum of squared coordinates is ‖Zu‖².'], tex: R`\frac1n\sum_{i=1}^n (z_i^\top u)^2 = \frac1n\,\|Zu\|^2 = \frac1n\,u^\top Z^\top Z\,u = u^\top R\,u` },
      { t: ['Ce que c\'est', 'Chno hiya', 'What it is'], b: ['Les projections sont centrées : uᵀRu est la **variance (inertie) du nuage projeté sur u**. Maximiser uᵀRu = trouver la direction où le nuage est le plus étalé.', 'uᵀRu = **variance dyal nuage projeté** 3la u.', 'uᵀRu is the **variance of the projected cloud**.'] }
    ]),
    proof(['Q7 (b) — Lagrangien : u est vecteur propre, le maximum vaut λ1', 'Q7 (b) — Lagrangien : u vecteur propre, max = λ1', 'Q7 (b) — Lagrangian: u is an eigenvector, the max is λ1'], [
      { t: ['Lagrangien', 'Lagrangien', 'Lagrangian'], b: ['On maximise uᵀRu sous la contrainte uᵀu = 1.', 'Nkbbrou uᵀRu b uᵀu = 1.', 'Maximise uᵀRu subject to uᵀu = 1.'], tex: R`L(u,\mu) = u^\top R\,u - \mu\,(u^\top u - 1)` },
      { t: ['Gradient nul', 'Gradient = 0', 'Zero gradient'], b: ['∇u(uᵀRu) = 2Ru (R symétrique) et ∇u(uᵀu) = 2u.', '∇(uᵀRu) = 2Ru, ∇(uᵀu) = 2u.', '∇(uᵀRu) = 2Ru, ∇(uᵀu) = 2u.'], tex: R`\frac{\partial L}{\partial u} = 2Ru - 2\mu u = 0 \;\Longrightarrow\; R\,u = \mu\,u` },
      { t: ['Valeur atteinte', 'Qima', 'Value reached'], b: ['u est donc un **vecteur propre** de R, et uᵀRu = µuᵀu = µ : la variance atteinte est la valeur propre. La plus grande possible est **λ1**, atteinte en u = u1.', 'u vecteur propre ; uᵀRu = µ → max = **λ1**.', 'u is an eigenvector; uᵀRu = µ → max = **λ1**.'] },
      { t: ['Axes suivants', 'Axes lli mor', 'Next axes'], b: ['En ajoutant la contrainte u ⊥ u1, on obtient u2 (λ2), puis u3 (λ3), etc. : les axes sont les vecteurs propres rangés par λ décroissantes.', 'u ⊥ u1 → u2, λ2 ; etc.', 'Adding u ⊥ u1 gives u2, λ2; etc.'] }
    ]),
    proof(['Q8 — Propriétés de Fk = Z uk', 'Q8 — Propriétés dyal Fk = Z uk', 'Q8 — Properties of Fk = Z uk'], [
      { t: ['(a) Moyenne nulle', '(a) Moyenne 0', '(a) Zero mean'], b: ['F̄k = (1/n)Σi Σj zij ujk = Σj ujk z̄j = 0 (chaque Zj est centrée).', 'F̄k = Σj ujk z̄j = 0.', 'F̄k = Σj ujk z̄j = 0.'] },
      { t: ['(b) Var(Fk) = λk', '(b) Var(Fk) = λk', '(b) Var(Fk) = λk'], b: ['Fk est centrée, donc :', 'Fk centrée :', 'Fk is centred:'], tex: R`\mathrm{Var}(F_k) = \frac1n F_k^\top F_k = u_k^\top R\,u_k = \lambda_k\,u_k^\top u_k = \lambda_k` },
      { t: ['(c) Cov(Fk, Fℓ) = 0', '(c) Cov(Fk, Fℓ) = 0', '(c) Cov(Fk, Fℓ) = 0'], b: ['Les uk sont orthonormés (R symétrique).', 'uk orthonormés.', 'The uk are orthonormal.'], tex: R`\mathrm{Cov}(F_k,F_\ell) = u_k^\top R\,u_\ell = \lambda_\ell\,u_k^\top u_\ell = 0 \quad (k \ne \ell)` }
    ]),
    plain(['Les composantes principales sont de **nouvelles variables** : chacune est une combinaison des Zj, elles sont **non corrélées** entre elles (pas de redondance) et rangées par variance décroissante λ1 ≥ λ2 ≥ … On garde les premières, on jette les dernières.', 'Fk = **variables jdad** : combinaison dyal Zj, **non corrélées**, mrtbin b variance. Nkhalliw lwlin.', 'Principal components are **new variables**: combinations of the Zj, **uncorrelated**, ordered by variance. Keep the first ones.']),

    // ------------------------------------------------------------------ Partie D
    h(['Partie D — Aides à l\'interprétation', 'Partie D — Aides à l\'interprétation', 'Part D — Interpretation aids']),
    proof(['Q9 (a) — Corr(Xj, Fk) = √λk ujk', 'Q9 (a) — Corr(Xj, Fk) = √λk ujk', 'Q9 (a) — Corr(Xj, Fk) = √λk ujk'], [
      { t: ['On passe à Zj', 'Nmchiw l Zj', 'Switch to Zj'], b: ['Zj = (Xj − x̄j)/σj avec σj > 0 : par Q3 (b), Corr(Xj, Fk) = Corr(Zj, Fk).', 'Q3 (b) : Corr(Xj, Fk) = Corr(Zj, Fk).', 'By Q3 (b): Corr(Xj, Fk) = Corr(Zj, Fk).'] },
      { t: ['Covariance', 'Covariance', 'Covariance'], b: ['Zj est la colonne j de Z, donc ZjᵀZ/n est la ligne j de R.', 'ZjᵀZ/n = ligne j dyal R.', 'ZjᵀZ/n is row j of R.'], tex: R`\mathrm{Cov}(Z_j,F_k) = \frac1n Z_j^\top Z u_k = (R\,u_k)_j = \lambda_k\,u_{jk}` },
      { t: ['On divise par les écarts-types', 'Nfasmou 3la écarts-types', 'Divide by the SDs'], b: ['σ(Zj) = 1 et σ(Fk) = √λk (Q8 b).', 'σ(Zj) = 1, σ(Fk) = √λk.', 'σ(Zj) = 1, σ(Fk) = √λk.'], tex: R`\mathrm{Corr}(X_j,F_k) = \frac{\lambda_k u_{jk}}{1\cdot\sqrt{\lambda_k}} = \sqrt{\lambda_k}\;u_{jk}` }
    ]),
    proof(['Q9 (b) et (c) — Σk Corr² = 1 et Σj Corr² = λk', 'Q9 (b) w (c) — Σk Corr² = 1 w Σj Corr² = λk', 'Q9 (b) and (c) — Σk Corr² = 1 and Σj Corr² = λk'], [
      { t: ['(b) Somme sur les axes', '(b) Somme 3la axes', '(b) Sum over axes'], b: ['Σk λk ujk² est le terme diagonal (j, j) de UΛUᵀ = R, qui vaut 1.', 'Σk λk ujk² = Rjj = 1.', 'Σk λk ujk² = Rjj = 1.'], tex: R`\sum_{k=1}^p \mathrm{Corr}^2(X_j,F_k) = \sum_{k=1}^p \lambda_k u_{jk}^2 = (U\Lambda U^\top)_{jj} = r_{jj} = 1` },
      { t: ['Cercle des corrélations', 'Cercle des corrélations', 'Correlation circle'], b: ['Dans le plan (F1, F2), la variable Xj est le point (Corr(Xj, F1), Corr(Xj, F2)). Comme la somme sur **tous** les axes vaut 1, ce point est **dans le cercle de rayon 1**. Près du cercle ⇒ Xj **bien représentée** par le plan ; près du centre ⇒ mal représentée (son information est sur d\'autres axes).', 'Point dakhel cercle rayon 1 ; 9rib l cercle → mzyan mmettla ; 9rib l centre → la.', 'The point is inside the unit circle; near the circle → well represented.'] },
      { t: ['(c) Somme sur les variables', '(c) Somme 3la variables', '(c) Sum over variables'], b: ['uk est unitaire.', 'uk unitaire.', 'uk is unit-norm.'], tex: R`\sum_{j=1}^p \mathrm{Corr}^2(X_j,F_k) = \lambda_k \sum_{j=1}^p u_{jk}^2 = \lambda_k\,\|u_k\|^2 = \lambda_k` }
    ]),
    proof(['Q10 — Σi CTRik = 1 et Σk cos²ik = 1', 'Q10 — Σi CTRik = 1 w Σk cos²ik = 1', 'Q10 — Σi CTRik = 1 and Σk cos²ik = 1'], [
      { t: ['Contributions', 'Contributions', 'Contributions'], b: ['Fk centrée et Var(Fk) = λk ⇒ Σi Fik² = n λk.', 'Σi Fik² = nλk.', 'Σi Fik² = nλk.'], tex: R`\sum_{i=1}^n \mathrm{CTR}_{ik} = \frac{1}{n\lambda_k}\sum_{i=1}^n F_{ik}^2 = \frac{n\lambda_k}{n\lambda_k} = 1` },
      { t: ['Qualité (cos²)', 'Qualité (cos²)', 'Quality (cos²)'], b: ['Les coordonnées (Fi1, …, Fip) de l\'individu i sont celles de zi dans la base orthonormée (u1, …, up) : Fik = ziᵀuk. Par Pythagore, Σk Fik² = ‖zi‖².', 'Fik = ziᵀuk ; Pythagore : Σk Fik² = ‖zi‖².', 'Fik = ziᵀuk; Pythagoras: Σk Fik² = ‖zi‖².'], tex: R`\sum_{k=1}^p \cos^2_{ik} = \frac{\sum_k F_{ik}^2}{\|z_i\|^2} = \frac{\|z_i\|^2}{\|z_i\|^2} = 1` },
      { t: ['Lecture', 'Kifach n9rawha', 'Reading'], b: ['**CTR** : part de l\'individu i dans la construction de l\'axe k (un individu qui contribue beaucoup « tire » l\'axe). **cos²** : qualité de représentation de i sur l\'axe k (proche de 1 ⇒ bien projeté, on peut l\'interpréter).', 'CTR = ch7al individu bna axe ; cos² = qualité dyal projection.', 'CTR = how much i builds the axis; cos² = projection quality.'] }
    ]),
    trap(['Ne pas confondre les deux sommes : **sur les axes k → 1** (pour une variable : cercle ; pour un individu : cos²) et **sur les variables j → λk** / **sur les individus i → 1** (CTR).', 'Ma tkhaltch : **3la axes → 1** ; **3la variables → λk** ; **3la individus → 1** (CTR).', 'Do not mix: **over axes → 1**; **over variables → λk**; **over individuals → 1** (CTR).']),

    // ------------------------------------------------------------------ ACP à 2 variables
    h(['ACP à deux variables — tout se calcule à la main', 'ACP b jouj variables — kolchi b lyed', 'Two-variable PCA — everything by hand']),
    formula(R`R = \begin{pmatrix} 1 & r \\ r & 1 \end{pmatrix},\quad \lambda_{1,2} = 1 \pm r,\quad u_1 = \tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\ u_2 = \tfrac{1}{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}`, ['Avec r > 0 : F1 = (Z1 + Z2)/√2 (« somme », effet taille) et F2 = (Z1 − Z2)/√2 (« différence », opposition). Les axes sont **toujours les bissectrices**, quelle que soit la valeur de r ; seule la part d\'inertie (1 + r)/2 dépend de r.', 'r > 0 : F1 = (Z1 + Z2)/√2, F2 = (Z1 − Z2)/√2. Axes dima bissectrices ; ghir % = (1 + r)/2 katb9a 3la r.', 'r > 0: F1 = (Z1 + Z2)/√2, F2 = (Z1 − Z2)/√2. Axes are always the bisectors; only the share (1 + r)/2 depends on r.']),
    example(['r = 0,8 : λ1 = 1,8 (90 %), λ2 = 0,2 (10 %). Corr(X1, F1) = √1,8/√2 = √0,9 ≈ 0,949. Si r = 0, λ1 = λ2 = 1 : aucune direction n\'est privilégiée, l\'ACP ne résume rien.', 'r = 0,8 : λ1 = 1,8 (90 %). Ila r = 0 : λ1 = λ2 = 1, ACP ma katlkhes walo.', 'r = 0.8: λ1 = 1.8 (90 %). If r = 0, λ1 = λ2 = 1: nothing to summarise.']),

    // ------------------------------------------------------------------ ACP à 3 variables
    h(['ACP à trois variables — la démarche', 'ACP b tlata variables — démarche', 'Three-variable PCA — the method']),
    p(['Avec p = 3, on calcule R (3 × 3), puis les valeurs propres par det(R − λI) = 0 (polynôme de degré 3) ou on les lit dans la sortie du logiciel. Les vérifications sont toujours les mêmes : **λ1 + λ2 + λ3 = 3**, λk ≥ 0, uk de norme 1 et orthogonaux.', 'B p = 3 : R (3 × 3), λ mn det(R − λI) = 0 wla mn logiciel. Vérifications : **Σλ = 3**, λ ≥ 0, uk norme 1 w orthogonaux.', 'With p = 3: R (3 × 3), eigenvalues from det(R − λI) = 0 or the software. Checks: **Σλ = 3**, λ ≥ 0, unit orthogonal uk.']),
    table([['Étape', 'Mar7ala', 'Step'], ['Ce qu\'on calcule', 'Chno kan7sbou', 'What we compute'], ['Vérification', 'Vérification', 'Check']], [
      [['1. Préparer', '1. Préparer', '1. Prepare'], ['Z (centrer-réduire), R = (1/n)ZᵀZ', 'Z, R = (1/n)ZᵀZ', 'Z, R = (1/n)ZᵀZ'], ['Diagonale de R = 1', 'Diagonale = 1', 'Diagonal = 1']],
      [['2. Diagonaliser', '2. Diagonaliser', '2. Diagonalise'], ['λ1 ≥ λ2 ≥ λ3 et u1, u2, u3', 'λ w uk', 'λ and uk'], ['Σλ = 3 ; ‖uk‖ = 1', 'Σλ = 3 ; ‖uk‖ = 1', 'Σλ = 3; ‖uk‖ = 1']],
      [['3. Choisir les axes', '3. Khtar axes', '3. Choose axes'], ['% d\'inertie λk/3, cumul, Kaiser (λ > 1), coude', '% λk/3, Kaiser, coude', '% λk/3, Kaiser, elbow'], ['Cumul ≥ 70–80 % en général', 'Cumul ≥ 70–80 %', 'Cumulative ≥ 70–80 %']],
      [['4. Variables', '4. Variables', '4. Variables'], ['Corr(Xj, Fk) = √λk ujk → cercle', 'Corr = √λk ujk', 'Corr = √λk ujk'], ['Σk Corr² = 1', 'Σk Corr² = 1', 'Σk Corr² = 1']],
      [['5. Individus', '5. Individus', '5. Individuals'], ['Fk = Zuk, CTR, cos²', 'Fk, CTR, cos²', 'Fk, CTR, cos²'], ['Σi CTR = 1 ; Σk cos² = 1', 'Σi CTR = 1 ; Σk cos² = 1', 'Σi CTR = 1; Σk cos² = 1']]
    ]),
    exam(['Au contrôle, rédige chaque démonstration en citant la **propriété** utilisée à chaque ligne (linéarité de la moyenne, Var(aX + b) = a²Var(X), Rᵀ = R, uᵀu = 1, tr(AB) = tr(BA), orthogonalité des uk), puis encadre le résultat. Pour une ACP numérique, termine toujours par les vérifications Σλ = p et Σk Corr² = 1.', 'F contrôle : kteb **propriété** f kol ster, w 7awwet natija. F ACP numérique : vérifie Σλ = p w Σk Corr² = 1.', 'In the test, cite the **property** used on each line and box the result; for a numeric PCA finish with Σλ = p and Σk Corr² = 1.']),
    quiz('acp-01', 'acp-02', 'acp-03', 'acp-04', 'acp-05', 'acp-06', 'acp-07', 'acp-08', 'acp-09', 'acp-10', 'acp-11', 'acp-12')
  ],
  keyPoints: [
    L(['Centrer-réduire : Zj de moyenne 0 et variance 1 ; R = (1/n)ZᵀZ est la matrice des corrélations, indépendante des unités.', 'Z : moyenne 0, variance 1 ; R = (1/n)ZᵀZ bla unités.', 'Z: mean 0, variance 1; R = (1/n)ZᵀZ is unit-free.']),
    L(['R symétrique et semi-définie positive (aᵀRa = Var(Za)) : λk ≥ 0 ; tr(R) = Σλk = p ; part de l\'axe k = λk/p.', 'R SDP → λk ≥ 0 ; Σλk = p ; part = λk/p.', 'R PSD → λk ≥ 0; Σλk = p; share = λk/p.']),
    L(['Axes = vecteurs propres de R (lagrangien : Ru = µu, max = λ1) ; Fk = Zuk : moyenne 0, Var = λk, Cov(Fk, Fℓ) = 0.', 'Axes = vecteurs propres ; Fk : moyenne 0, Var = λk, Cov = 0.', 'Axes = eigenvectors; Fk: mean 0, Var = λk, Cov = 0.']),
    L(['Corr(Xj, Fk) = √λk ujk ; Σk Corr² = 1 (cercle de rayon 1) ; Σj Corr² = λk.', 'Corr = √λk ujk ; Σk = 1 ; Σj = λk.', 'Corr = √λk ujk; Σk = 1; Σj = λk.']),
    L(['CTRik = Fik²/(nλk), Σi = 1 ; cos²ik = Fik²/‖zi‖², Σk = 1. Deux variables : λ = 1 ± r, axes = bissectrices.', 'CTR Σi = 1 ; cos² Σk = 1 ; 2 variables : λ = 1 ± r.', 'CTR Σi = 1; cos² Σk = 1; 2 variables: λ = 1 ± r.'])
  ]
};
