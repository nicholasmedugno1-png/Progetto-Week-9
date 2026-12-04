import { Container, Nav, Navbar } from "react-bootstrap";

function MyNav() {
    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <div className="MyLogo">

                    <Navbar.Brand href="#home">
                        <img className="w-100"
                            src="/img/Netflix-Logo.png"
                            alt="Netflix"
                            onClick={(e) => { 
                                e.preventDefault();
                                window.location.href = "index.html";
                            }}
                        />
                    </Navbar.Brand>
                </div>

                <Nav className="me-auto">
                    <Nav.Link href="#Home">Home</Nav.Link>
                    <Nav.Link href="#TVShows">TV Shows</Nav.Link>
                    <Nav.Link href="#Movies">Movies</Nav.Link>
                    <Nav.Link href="#RecentlyAdded">Recently Added</Nav.Link>
                    <Nav.Link href="#MyList">My List</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
}

export default MyNav