import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const currentYear = new Date().getFullYear();

const MyFooter = () => {
    return (
        <Container fluid
        as='footer'
        className="bg-dark">
            <Container className="text-muted">
            <Row >
            <Col sm={12} className="d-flex gap-2 ms-2 mb-2">
                <a href="#facebook" className="text-white fs-5" aria-label="Facebook">
                        <FaFacebook />
                    </a>
                <a href="#facebook" className="text-white fs-5" aria-label="Facebook">
                        <FaInstagram />
                    </a>
                <a href="#" className="text-white fs-5" aria-label="Facebook">
                        <FaTwitter />
                    </a>
                <a href="#facebook" className="text-white fs-5" aria-label="Facebook">
                        <FaYoutube />
                    </a>
            </Col>
            </Row>
            <Row className="justify-content-center justify-content-around">
                <Col sm={12} md={3}>
                <ul className="list-unstyled">
                    <li><a href="#" className="text-decoration-none link-light">Audio and Subtitles</a></li>
            <li><a href="#" className="text-decoration-none link-light">Media Center</a></li>
            <li><a href="#" className="text-decoration-none link-light">Privacy</a></li>
            <li><a href="#" className="text-decoration-none link-light">Contact us</a></li>
                </ul>
                </Col>
                <Col sm={12} md={3}>
                 <ul className="list-unstyled">
                    <li><a href="#" className="text-decoration-none link-light">Audio Description</a></li>
            <li><a href="#" className="text-decoration-none link-light">Investor Relations</a></li>
            <li><a href="#" className="text-decoration-none link-light">Legal Notices</a></li>
                </ul>
                </Col>
                <Col sm={12} md={3}>
                 <ul className="list-unstyled">
                    <li><a href="#" className="text-decoration-none link-light">Help Center</a></li>
            <li><a href="#" className="text-decoration-none link-light">Jobs</a></li>
            <li><a href="#" className="text-decoration-none link-light">Cookie Preferences</a></li>
                </ul>
                </Col>
                <Col sm={12} md={2}>
                 <ul className="list-unstyled">
                    <li><a href="#" className="text-decoration-none link-light">Gift Cards</a></li>
            <li><a href="#" className="text-decoration-none link-light">Terms of Use</a></li>
            <li><a href="#" className="text-decoration-none link-light">Corporate Information</a></li>
                </ul>
                </Col>
            </Row>
            <Row className="mb-2">
                <Col xs={12}>
                <button className="btn border-light text-light">Service Code</button>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                <p>© 1997 - {currentYear} Netflix, inc</p>
                </Col>
            </Row>
            </Container>
        </Container>
    )
}

export default MyFooter
