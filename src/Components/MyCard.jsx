import { Component } from "react";
import { Card, Modal } from "react-bootstrap";
// import CommentArea from "./CommentArea";

const FALLBACK_POSTER =
    "https://placehold.co/300x450/212529/ffffff?text=No+Poster";

class MyCard extends Component {
    state = {
        selected: false,
        imgError: false,
    };

    open = () => {
        this.setState({ selected: true });
    };

    close = () => {
        this.setState({ selected: false });
    };

    handleImgError = () => {
        if (!this.state.imgError) {
            this.setState({ imgError: true });
        }
    };
   
   
    componentDidUpdate(prevProps) {
    if (
      prevProps.movie?.imdbID !== this.props.movie?.imdbID &&
      this.state.imgError
    ) {
      this.setState({ imgError: false });
    }
  }

    render() {
        const { movie } = this.props;
        const hasPoster =
            movie.Poster && movie.Poster !== "N/A" && !this.state.imgError;
        const posterUrl = hasPoster ? movie.Poster : FALLBACK_POSTER;

        return (
            <>
                <Card
                    className={
                        "movie-cover bg-dark border-0" +
                        (this.state.selected ? " selected" : "")
                    }
                    onClick={this.open}
                    style={{ cursor: "pointer" }}
                >
                    <Card.Img
                        src={posterUrl}
                        alt={movie.Title}
                        className="img-fluid rounded"
                        onError={this.handleImgError}
                    />
                </Card>

                <Modal
                    show={this.state.selected}
                    onHide={this.close}
                    centered
                    scrollable
                >
                    <Modal.Header
                        closeButton
                        className="bg-dark text-white border-secondary"
                    >
                        <Modal.Title className="fs-5">{movie.Title}</Modal.Title>
                    </Modal.Header>

                    <Modal.Body className="bg-dark text-white">
                        <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                            <img
                                src={posterUrl}
                                alt={movie.Title}
                                className="rounded"
                                style={{ width: "140px", objectFit: "cover" }}
                            />
                            <div>
                                <p className="mb-1">
                                    <strong>Titolo:</strong> {movie.Title}
                                </p>
                                <p className="mb-1">
                                    <strong>Anno:</strong> {movie.Year}
                                </p>
                                <p className="mb-1 text-capitalize">
                                    <strong>Tipo:</strong> {movie.Type}
                                </p>
                            </div>
                        </div>
                        <hr className="border-secondary" />
                        {/* <CommentArea elementId={movie.imdbID} /> */}
                    </Modal.Body>
                </Modal>
            </>
        );
    }
}

export default MyCard;


