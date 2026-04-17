import React from 'react';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1>Francineide Morais</h1>
        <p>Dev | React | JavaScript</p>
        <nav>
          <a href="#projects">Projetos</a>
          <a href="#contact">Contato</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;