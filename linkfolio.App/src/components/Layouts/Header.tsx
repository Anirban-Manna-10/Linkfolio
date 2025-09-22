import React from "react";
import { Navbar, Container, Nav, Dropdown, Image } from "react-bootstrap";
import { Notifications as Bell } from "@mui/icons-material"; // bootstrap icon
import "bootstrap/dist/css/bootstrap.min.css";

const Header: React.FC = () => {
  return (
    <Navbar bg="primary" className="shadow-sm px-2 py-1 mt-2 rounded-4 mb-3" expand="lg" >
      <Container fluid className="d-flex justify-content-between align-items-center text-light">
        {/* Left side - Welcome message */}
        <div className="fw-semibold">
          Welcome, <span className="fs-5">Anirban</span>
        </div>

        {/* Right side - Notification + User */}
        <Nav className="d-flex align-items-center gap-3">
          
          <div className="p-2 d-flex align-items-cenetr justify-content-center" style={{height : "40px" , width : "40px"}}>
            <Bell style={{fontSize : '20px'}} className="cursor-pointer" />
          </div>

          {/* User dropdown */}
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="dark"
              className="d-flex align-items-center border-0 bg-transparent shadow-none"
            >
              <Image
                src="./src/assets/image.png"
                roundedCircle
                width="32"
                height="32"
                className="me-2"
              />
              <span className="fw-medium">Anirban Manna</span>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="#/profile">Profile</Dropdown.Item>
              <Dropdown.Item href="#/settings">Settings</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item href="#/logout">Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
