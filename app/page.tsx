import Header from "@/components/Header";
import GuideCard from "@/components/GuideCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-700">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <Header />
        <section className="space-y-6 md:space-y-8" aria-label="Exam guide sections">
          <GuideCard
            questionNumber="1"
            timeEstimate="3–4 min"
            title="Compute the determinant of a 2×2 or 3×3 matrix"
            fastestMethod={
              <>
                For 2×2: use <strong>ad − bc</strong>. For 3×3: use Sarrus rule or
                cofactor expansion along a row/column with many zeros.
              </>
            }
            formula={`det(A) = ad - bc   (2×2)
| a  b |
| c  d |  = ad - bc

3×3: Sarrus rule or expand by row/column`}
          >
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>2×2:</strong> If A = [[a,b],[c,d]], then det(A) = ad − bc.
              </li>
              <li>
                <strong>3×3:</strong> Use the rule of Sarrus or cofactor expansion.
                Choose a row or column with the most zeros to minimize work.
              </li>
              <li>Check: If two rows or columns are proportional, det(A) = 0.</li>
            </ul>
          </GuideCard>

          <GuideCard
            questionNumber="2"
            timeEstimate="4–5 min"
            title="Find eigenvalues and eigenvectors"
            fastestMethod={
              <>
                Solve <strong>det(A − λI) = 0</strong> for λ, then for each λ solve{" "}
                <strong>(A − λI)v = 0</strong> for v. Use the trace and determinant
                for 2×2 to get eigenvalues quickly.
              </>
            }
            formula={`det(A - λI) = 0   →  find λ

For 2×2: λ₁ + λ₂ = tr(A),  λ₁λ₂ = det(A)
(A - λI)v = 0  →  find v for each λ`}
          >
            <ul className="list-disc list-inside space-y-2">
              <li>Eigenvalues: solve det(A − λI) = 0.</li>
              <li>
                For 2×2: λ₁ + λ₂ = trace(A), λ₁ · λ₂ = det(A). Use these to get
                λ₁, λ₂ without fully expanding the characteristic polynomial.
              </li>
              <li>Eigenvectors: for each λ, solve (A − λI)v = 0 (nonzero v).</li>
            </ul>
          </GuideCard>

          <GuideCard
            questionNumber="3"
            timeEstimate="3–4 min"
            title="Matrix multiplication and powers"
            fastestMethod={
              <>
                Do one row × one column at a time. For <strong>A²</strong> or{" "}
                <strong>Aⁿ</strong>, if A is diagonalizable use Aⁿ = P Dⁿ P⁻¹ with
                D diagonal.
              </>
            }
            formula={`(AB)_{ij} = row i of A · column j of B

If A = P D P⁻¹ then Aⁿ = P Dⁿ P⁻¹
(D diagonal ⇒ Dⁿ = diagonal of λᵢⁿ)`}
          >
            <ul className="list-disc list-inside space-y-2">
              <li>(AB)ᵢⱼ = (row i of A) · (column j of B). Do one entry at a time.</li>
              <li>If A = P D P⁻¹ with D diagonal, then Aⁿ = P Dⁿ P⁻¹.</li>
              <li>Dⁿ is the diagonal matrix with (λᵢ)ⁿ on the diagonal.</li>
            </ul>
          </GuideCard>

          <GuideCard
            questionNumber="4"
            timeEstimate="4–5 min"
            title={"Inverse of a 2×2 matrix and Cramer's rule"}
            fastestMethod={
              <>
                For 2×2: <strong>A⁻¹ = (1/det A) · [[d,−b],[−c,a]]</strong>. For
                Ax = b, xᵢ = det(Aᵢ)/det(A) where Aᵢ is A with column i replaced by
                b.
              </>
            }
            formula={`2×2: A⁻¹ = 1/(ad-bc) · | d  -b |
                            | -c  a  |

Cramer: x_i = det(A_i) / det(A)
A_i = A with column i replaced by b`}
          >
            <ul className="list-disc list-inside space-y-2">
              <li>
                For invertible 2×2 matrix A = [[a,b],[c,d]], A⁻¹ = (1/(ad−bc)) ·
                [[d,−b],[−c,a]].
              </li>
              <li>{"Cramer's rule: xᵢ = det(Aᵢ) / det(A), Aᵢ = A with column i replaced by b."}</li>
              <li>Use Cramer for small systems when you need one component.</li>
            </ul>
          </GuideCard>

          <GuideCard
            questionNumber="5"
            timeEstimate="3–4 min"
            title="Rank, nullity, and linear independence"
            fastestMethod={
              <>
                Row reduce to REF: <strong>rank = # pivot columns</strong>,{" "}
                nullity = n − rank. Vectors are linearly independent iff the
                matrix with them as columns has full column rank.
              </>
            }
            formula={`rank(A) = # pivot columns (after REF)
nullity(A) = n - rank(A)
rank(A) + nullity(A) = n (columns)`}
          >
            <ul className="list-disc list-inside space-y-2">
              <li>Rank = number of pivot columns in any REF of A.</li>
              <li>Nullity = number of columns − rank = dim(null space).</li>
              <li>rank(A) + nullity(A) = number of columns of A.</li>
              <li>Columns are linearly independent iff rank = number of columns.</li>
            </ul>
          </GuideCard>
        </section>
        <footer className="mt-12 md:mt-16 text-center text-white/80 text-sm">
          <p>Linear Algebra Exam Quick Guide — Good luck on your makeup exam.</p>
        </footer>
      </div>
    </div>
  );
}
