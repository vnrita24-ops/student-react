function Contact(){
    return(
        <div>
            <div className="card">
                <h2>Contact Us</h2>
                <p>If you have any questions or need assistance, please feel free to contact us:</p>
                <ul>
                    <li><strong>Email:</strong> info@studentmanagement.com</li>
                    <li><strong>Phone:</strong> 994892739</li>
                    <li><strong>Address:</strong> 123 Education Street, Learning City</li>
                </ul>
            </div>
            <div className="card">
                <h3>Send us a Message</h3>
                <form>
                    <div>
                        <label htmlFor="name">Name:</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div>
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div>
                        <label htmlFor="message">Message:</label>
                        <textarea id="message" name="message" rows="4" required></textarea>
                    </div>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        </div>
    );
}

export default Contact;