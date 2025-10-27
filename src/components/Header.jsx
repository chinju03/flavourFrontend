import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { IoIosAddCircleOutline } from "react-icons/io";
import { MdGridView } from "react-icons/md";
import { Link } from 'react-router-dom';


function Header() {
  return (
    <>
   <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to={"/"} >RecipeHut</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to={"/recipe"} ><IoIosAddCircleOutline /><br />Recipes </Nav.Link> 
            <Nav.Link as={Link} to={"/viewrecipe"}><MdGridView /> <br /> view</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  )
}

export default Header