import styled from 'styled-components';

export const AuthCard = styled.div`
  background-color: #071626;
  border: 1.2px solid #48627f;
  border-radius: 16px;

  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.35);
  margin: 50px auto;
  padding: 38px 75px;

  max-width: 630px;
`;

export const HeaderWrapper = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
`;

export const HeaderIcon = styled.img`
  width: 96;
  height: 96;
`;
export const HeaderTittle = styled.h1`
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-size: ${({ theme }) => theme.typography.fontSize.hero};
  color: ${({ theme }) => theme.colors.text};
`;

export const HeaderDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
`;
