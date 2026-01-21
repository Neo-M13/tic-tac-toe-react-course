import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";
import {
  HeaderWrapper,
  Logo,
  LightModeIcon,
  DarkModeIcon,
} from "./Header.styled";
import tictactoe from "../../assets/tictactoe.svg";
import { useNavigate } from "react-router-dom";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  return (
    <HeaderWrapper>
      <Logo src={tictactoe} alt="Tic Tac Toe" onClick={() => navigate("/")} />
        

      <span onClick={() => toggleTheme()}>
        {theme === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
      </span>

      {/* <button onClick={() => toggleTheme()}>Toggle Theme</button> */}
    </HeaderWrapper>
  );
}

export default Header;
