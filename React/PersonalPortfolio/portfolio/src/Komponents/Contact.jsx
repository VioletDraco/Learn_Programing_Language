import { useState } from "react"

function Contact(){
    function handleSubmit(e){e.preventDefault(); setSent(true)}
    const [sent,setSent] = useState(false)
    return(
        <section id="contact" className="contact">
            <h2 className="section-title">Kontakt</h2>
            <div className="contact-container">
                <p>Kontakt ze mną (Contact me)</p>
                <section className="contact-links">
                    <a href="mailto:violetdraco@gmail.com">VioletDraco@gmail.com</a>
                    <a href="https://github.com/VioletDraco" target="_blank" rel="noreferrer">GitHub</a>
                </section>
                <form onSubmit={handleSubmit} className="contact-form">
                    <input type="text" placeholder="Your name" required/>
                    <input type="email" placeholder="Your e-mail" required/>
                    <textarea rows="5" placeholder="Message..." required></textarea>
                    <button type="submit" className="btn-primary">Send Message</button>
                    {sent && <p>Thanks! Your message has been sent.</p>}
                </form>
            </div>
        </section>
    )
}

export default Contact