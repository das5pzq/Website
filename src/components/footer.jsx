import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
    return (
        <footer style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            justifyContent: 'center', 
            alignItems: 'center', 
            padding: '20px',
            backgroundColor: 'var(--bg)',
            borderTop: '2px solid var(--border)',
        }}>
            <Container fluid  >
                <Row className="bg-primary text-white">
                    <Col className="text-white"><code style={{ fontSize: '18px' }}><a href="mailto:das5pzq@virginia.edu">das5pzq@virginia.edu</a></code></Col>
                    {/* <Col className="text-white"><a href="mailto:devin@virginia.edu"></Col> */}
                </Row>
            </Container>
            <Container fluid  >
                <Row className="bg-primary text-white">
                    <Col className="text-white"><code style={{ fontSize: '18px' }}><a href="https://www.linkedin.com/in/devinseay">LinkedIn</a></code></Col>
                    {/* <Col className="text-white"><a href="mailto:devin@virginia.edu"></Col> */}
                </Row>
            </Container>
            <Container fluid  >
                <Row className="bg-secondary text-white">
                    <Col className="text-white"><code style={{ fontSize: '18px' }}><a href="https://arxiv.org/abs/1905.08717">arXiv</a></code></Col>
                </Row>
            </Container>
            <Container fluid  >
                <Row className="bg-secondary text-white">
                    <Col className="text-white"><code style={{ fontSize: '18px' }}><a href="https://scholar.google.com/citations?hl=en&user=MCtTq_0AAAAJ&view_op=list_works&gmla=AIqSsVvgBuZel3lg1cDbZzgEl-R449ABnr5P2lQPEQ-x331qWS-HofMlSyffjyiP0Ch56-bTRPuYY7Gw-2rQ0oxf">Google Scholar</a></code></Col>
                </Row>
            </Container>
            <Container fluid  >
                <Row className="bg-secondary text-white">
                    <Col className="text-white"><code style={{ fontSize: '18px' }}><a href="https://github.com/das5pzq">Github</a></code></Col>
                </Row>
            </Container>
        </footer>
    )
}