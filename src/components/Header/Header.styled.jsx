import styled from "styled-components";
import { MdOutlineLightMode, MdOutlineDarkMode } from "react-icons/md";

export const HeaderWrapper = styled.header`
  display: flex;
  justify-content: space-between;
  height: 10vh;

  padding: 0 2rem;
`;

export const Logo = styled.img`
  height: 4rem;
  margin-top: 0.5rem
  cursor: pointer;

  &:hover {
  filter: drop-shadow(0 0 10px ${(props) => props.theme.colors.yellow});
}
`;

export const LightModeIcon = styled(MdOutlineLightMode)`
  color: ${(props) => props.theme.colors.text};
  font-size: 2rem;
  margin-top: 0.6rem;
  cursor: pointer;

  
  
  &:hover {
  filter: drop-shadow(0 0 10px ${(props) => props.theme.colors.yellow});
  
  }


  
`;

export const DarkModeIcon = styled(MdOutlineDarkMode)`
  color: ${(props) => props.theme.colors.text};
  font-size: 2rem;
  margin-top: 0.6rem;
  cursor: pointer;

  
  &:hover {
  filter: drop-shadow(0 0 10px ${(props) => props.theme.colors.yellow});
  

`;
