import { Outlet } from "react-router-dom";

export default function About() {
  return (
    <div style={{ border: "solid white" }}>
      <h3>About us</h3>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloribus
        fugit molestias, doloremque quibusdam autem blanditiis ab provident,
        atque sint vero, repudiandae officia consectetur minima! Laborum at
        officia excepturi voluptatum ipsa!
      </p>
      <Outlet />
    </div>
  );
}
