import "../css/home.css";

const Testimonials = () => {
    return (
      <section id="testimonials" className="container-fluid py-5 bg1 text-light">
        
        <h2 className="text-center display-5 mb-5">What Our Clients Say</h2>
        <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
        
          <div className="carousel-inner">
            {/* Testimonial 1 */}
            <div className="carousel-item active">
              <div className="shadow-sm p-4 mx-auto text-center" style={{ maxWidth: "800px" }}>
                
                <div className="mb-4">
                  <i className="bi bi-quote fs-1  opacity-50"></i>
                </div>
                <p id="lead" className="lead mb-4">
                  Dear Vibeseffect, Thank you for your excellent work during the Prado Power Retreat! 
                  The quality of the pictures truly captured the essence of the event, and we appreciate your professionalism and attention to detail.
                  Thank you again for your great work!
                </p>
                <div className="d-flex justify-content-center align-items-center">
                  <div className="text-start">
                    <h5 className="mb-1 fw-bold">Dr. Alex Tamunomiegbam.</h5>
                    <p className="small mb-0">Event Photography Client</p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Testimonial 2 */}
            <div className="carousel-item">
              <div className="shadow-sm p-4 mx-auto text-center" style={{ maxWidth: "800px" }}>
                <div className="mb-4">
                  <i className="bi bi-quote fs-1 opacity-50"></i>
                </div>
                <p id="lead" className="lead mb-4">
                  Dear Vibeseffect Team, Thank you for your excellent work on shooting our HalHad Foundation documentary. 
                  The quality of the footage truly captured the essence of our mission, and we appreciate your professionalism and attention to detail throughout the project.
                  Thank you again for your outstanding work!
                </p>
                <div className="d-flex justify-content-center align-items-center">
                  <div className="text-start">
                    <h5 className="mb-1 fw-bold">Amb. Halimat</h5>
                    <p className="small mb-0">Portrait Photography Client</p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Testimonial 3 */}
            <div className="carousel-item">
              <div className="shadow-sm p-4 mx-auto text-center" style={{ maxWidth: "800px" }}>
                <div className="mb-4">
                  <i className="bi bi-quote fs-1  opacity-50"></i>
                </div>
                <p id="lead" className="lead mb-4">
                  Awesome work. You are very good at what you do. You displayed professionalism at every stage - negotiation, 
                  the shoot itself, customer experience, post shoot service. I'll definitely be recommending your services and I'll also be a repeat customer! 
                  Well-done, Mr. Edward and Team!
                </p>
                <div className="d-flex justify-content-center align-items-center">
                  <div className="text-start">
                    <h5 className="mb-1 fw-bold">Mr Ogunsesan Victor</h5>
                    <p className="small mb-0">Portrait Photography Clients</p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Testimonial 4 */}
            <div className="carousel-item">
              <div className="shadow-sm p-4 mx-auto text-center" style={{ maxWidth: "800px" }}>
                <div className="mb-4">
                  <i className="bi bi-quote fs-1  opacity-50"></i>
                </div>
                <p id="lead" className="lead mb-4">
                  Mr. Vibes Effects, You truly showed your magic at our event! 😁😁 We're absolutely thrilled with the wedding photos and video. 
                  You captured every joyful moment so beautifully. 💝 
                  Your creativity, professionalism, and easygoing vibe made the whole experience amazing. 
                  We'll forever cherish these memories—and proudly recommend you to anyone, even the President! 😄 Thanks again. Keep up the great work! 🎥📸
                </p>
                <div className="d-flex justify-content-center align-items-center">
                  <div className="text-start">
                    <h5 className="mb-1 fw-bold">Mr & Mrs Elliott</h5>
                    <p className="small mb-0">Wedding Photography Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <div className="carousel-indicators position-relative mt-4">
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="0" className="active bg-light" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="1" className="bg-light" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="2" className="bg-light" aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="3" className="bg-light" aria-label="Slide 4"></button>
          </div>
        </div>
      </section>
    );
  };

export default Testimonials;