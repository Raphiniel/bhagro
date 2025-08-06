import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Baobab Hotel. All rights reserved.</p>
      <p>Contact Reception: Ext 0</p>
      <p>Located in Hwange, Zimbabwe</p>
    </footer>
  );
};

export default Footer;