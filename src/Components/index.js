import React from "react";
import styled, { keyframes } from "styled-components";

const getSlide = (childIndex, reverse) => keyframes`
  from {
    transform: translateX(${childIndex * 100}%);
  }
  to {
    transform: translateX(${(reverse ? -100 : 100) + 100 * childIndex}%);
  }
`;

const UsersWrapper = styled.section`
  white-space: nowrap;
  overflow: hidden;
  padding: 0.5rem 0;
  display: flex;
  align-items: center;
`;

const UsersSlider = styled.span`
  display: inline-block;
  animation: ${({ offset, reverse }) => getSlide(offset || 0, reverse)} 18s linear infinite;
  white-space: nowrap;
  overflow: hidden;
  position: absolute;

  ${UsersWrapper} {
    flex-direction: ${({ reverse }) => (reverse ? "row" : "row-reverse")};
  }

  @media (prefers-reduced-motion) {
    animation: none;
  }
`;

const UsersSliderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 4.75rem;
  overflow: hidden;
  position: relative;
  background-color: var(--surface-card);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  backdrop-filter: blur(8px);
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 10%,
    #000 90%,
    transparent 100%
  );
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 10%,
    #000 90%,
    transparent 100%
  );

  &:hover ${UsersSlider} {
    animation-play-state: paused;
  }
`;

const CompanyLogo = styled.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  height: ${(p) => p.height || "2.5rem"};
  margin: 0 1rem;
  bottom: ${(p) => p.bottom || 0};
  opacity: 0.85;
  transition: opacity 150ms ease, transform 150ms ease;

  svg {
    height: 100%;
    width: auto;
    max-width: 96px;
  }

  &:hover {
    opacity: 1;
    transform: scale(1.12);
  }
`;

const SortedLogos = ({ users }) => (
  <UsersWrapper>
    {users.map(
      ({ name, logo: Logo }, index) =>
        Logo && (
          <CompanyLogo key={name || index} title={name}>
            <Logo />
          </CompanyLogo>
        )
    )}
  </UsersWrapper>
);

const UsersLogos = ({ users, reverse }) => {
  return (
    <UsersSliderContainer>
      <UsersSlider offset={-1} reverse={reverse}>
        <SortedLogos users={users} />
      </UsersSlider>
      <UsersSlider offset={0} reverse={reverse}>
        <SortedLogos users={users} />
      </UsersSlider>
      <UsersSlider offset={1} reverse={reverse}>
        <SortedLogos users={users} />
      </UsersSlider>
    </UsersSliderContainer>
  );
};

export default UsersLogos;
