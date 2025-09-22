import React, { useState } from "react";
import { Badge, Form, InputGroup, Button, Collapse } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { SpaceDashboardRounded, PeopleAlt, KeyOutlined, SearchOutlined } from "@mui/icons-material";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useAppSelector } from "../../Redux/hooks";

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const userLoginData = useAppSelector((state) => state.userDataStore);

  const menuItems = [
    { name: "Overview", icon: <SpaceDashboardRounded />, route: "overview" },
    { name: "Positions", icon: <KeyOutlined />, route: "positions", badge: 8 },
    { name: "Branding", icon: <PeopleAlt />, route: "branding", badgeText: "New" },
    { name: "Team Management", icon: <PeopleAlt />, route: "team-management" },
  ];

  const isActive = (route?: string) => {
  if (!route) return false;
  return location.pathname.startsWith(`/app/${route}`);
};


  return (
    <div className="d-flex flex-column vh-100 p-3 bg-white border-end" style={{ width: '280px' }}>
      <h3 className="mb-4 text-primary">Jobsly</h3>

      <InputGroup className="mb-3">
        <Form.Control placeholder="Search" />
        <Button variant="outline-secondary"><SearchOutlined /></Button>
      </InputGroup>

      <div className="flex-grow-1">
        {menuItems.map((item) => (
          <div
            key={item.name}
            className={`d-flex justify-content-between align-items-center p-2 mb-1 rounded ${isActive(item.route) ? 'bg-primary text-white' : 'text-dark'}`}
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(item.route!)}
          >
            <div className="d-flex align-items-center gap-3">{item.icon}<span>{item.name}</span></div>
            <div>
              {item.badge && <Badge bg="primary">{item.badge}</Badge>}
              {item.badgeText && <Badge bg="success">{item.badgeText}</Badge>}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto d-flex align-items-center gap-2 p-2 border-top">
        <div className="rounded-circle" style={{overflow : "hidden" , height : "50px" , width : "50px"}}>
            <img src="./src/assets/image.png" className="h-100 w-100" alt="user" />
        </div>
        <div>
          <div className="fw-bold">{userLoginData.name}</div>
          <div className="text-muted" style={{ fontSize: '0.85rem' }}>{userLoginData.email}</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
