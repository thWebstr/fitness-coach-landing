import './App.css';

function App() {
  return (
    <div>
      {/* Hero */}
      <section>
        <h1>Transform Your Body in 90 Days</h1>
        <p>Get personalized workout plans, nutrition guidance, and 24/7 support</p>
        <button>Start Free Trial</button>
      </section>

      {/* Benefits - 3 cards */}
      <section>
        <h2>Why Choose Our Program</h2>
        <div>
          <div>
            <h3>Custom Workout Plans</h3>
            <p>Tailored exercises for your goals</p>
          </div>
          <div>
            <h3>Nutrition Guidance</h3>
            <p>Meal plans to fuel your transformation</p>
          </div>
          <div>
            <h3>24/7 Support</h3>
            <p>Direct access to your coach anytime</p>
          </div>
        </div>
      </section>

      {/* How It Works - 3 steps */}
      <section>
        <h2>How It Works</h2>
        <div>
          <div>
            <span>1</span>
            <h3>Book Free Consultation</h3>
            <p>Discuss your goals</p>
          </div>
          <div>
            <span>2</span>
            <h3>Get Your Custom Plan</h3>
            <p>Receive your plan in 24 hours</p>
          </div>
          <div>
            <span>3</span>
            <h3>Start Transforming</h3>
            <p>Begin with weekly check-ins</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <h2>Real Results</h2>
        <div>
          <div>
            <p>"Lost 30 pounds in 12 weeks!"</p>
            <p>- Sarah M.</p>
          </div>
          <div>
            <p>"Best investment in myself!"</p>
            <p>- John D.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section>
        <h2>Ready to Transform?</h2>
        <button>Start Your Free Trial</button>
      </section>
    </div>
  );
}

export default App;