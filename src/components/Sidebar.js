import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaRobot } from 'react-icons/fa';

const Sidebar = () => {
  const [activeLink, setActiveLink] = useState('/');

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>
          <FaRobot /> ReboOper
        </h2>
      </div>
      <ul>
        <li>
          <Link
            to="/"
            className={activeLink === '/' ? 'active' : ''}
            onClick={() => setActiveLink('/')}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/devices"
            className={activeLink === '/devices' ? 'active' : ''}
            onClick={() => setActiveLink('/devices')}
          >
            Devices
          </Link>
        </li>
        <li>
          <Link
            to="/support"
            className={activeLink === '/support' ? 'active' : ''}
            onClick={() => setActiveLink('/support')}
          >
            Support
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
