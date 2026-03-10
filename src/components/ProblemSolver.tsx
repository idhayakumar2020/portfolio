export default function ProblemSolver() {
  return (
    <section className="section problem-solver" id="projects">
      <h2 className="section-title">
        The <span>Problem Solver</span>
      </h2>

      {/* Problem 1 */}
      <div className="problem-card">
        <h3>Challenge: Slow Dashboard with Complex Data Rendering</h3>
        <div className="problem-steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Identified the Problem</h4>
              <p>
                The e-commerce admin dashboard was experiencing 3-5 second load times with visible UI freezes when rendering large product catalogs (5000+ items) and real-time analytics charts simultaneously. Users were reporting frustration and abandoning the dashboard.
              </p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Diagnosed Root Causes</h4>
              <p>
                Used React DevTools Profiler to identify unnecessary re-renders across 12+ components. Found that Redux state updates were triggering full tree re-renders, and large API responses were being processed on the main thread, blocking UI updates.
              </p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Implemented Solutions</h4>
              <p>
                Applied React.memo and useMemo strategically to prevent unnecessary re-renders. Implemented virtualized lists for product catalogs, added skeleton loaders for perceived performance, and restructured Redux slices to minimize state coupling between unrelated components.
              </p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>Validated & Iterated</h4>
              <p>
                Conducted performance testing with Lighthouse and real user monitoring. Gathered feedback from the operations team and iterated on the loading sequence to prioritize critical data display.
              </p>
            </div>
          </div>
        </div>
        <div className="impact-metrics">
          <div className="metric">
            <div className="metric-value">60%</div>
            <div className="metric-label">Faster Load Times</div>
          </div>
          <div className="metric">
            <div className="metric-value">40%</div>
            <div className="metric-label">Fewer Re-renders</div>
          </div>
          <div className="metric">
            <div className="metric-value">3x</div>
            <div className="metric-label">Better UX Score</div>
          </div>
        </div>
      </div>

      {/* Problem 2 */}
      <div className="problem-card">
        <h3>Challenge: Complex Invoice Form with Dynamic Calculations</h3>
        <div className="problem-steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Identified the Problem</h4>
              <p>
                The billing system required dynamic invoice forms where adding/removing line items needed real-time price calculations, tax computations, and conditional discount logic. The existing implementation had validation gaps causing incorrect invoices and payment disputes.
              </p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Designed the Architecture</h4>
              <p>
                Chose React Hook Form for performant form state management (no re-renders on every keystroke) combined with Zod for type-safe schema validation. Designed a composable field array pattern that could handle dynamic rows with interdependent calculated fields.
              </p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Built & Shipped</h4>
              <p>
                Implemented dynamic form arrays with auto-calculated totals, tax rates, and discount logic. Added comprehensive validation with user-friendly error messages, and integrated PDF generation for seamless invoice download and client billing workflows.
              </p>
            </div>
          </div>
        </div>
        <div className="impact-metrics">
          <div className="metric">
            <div className="metric-value">95%</div>
            <div className="metric-label">Fewer Invoice Errors</div>
          </div>
          <div className="metric">
            <div className="metric-value">50%</div>
            <div className="metric-label">Faster Invoice Creation</div>
          </div>
          <div className="metric">
            <div className="metric-value">Zero</div>
            <div className="metric-label">Payment Disputes</div>
          </div>
        </div>
      </div>
    </section>
  );
}
