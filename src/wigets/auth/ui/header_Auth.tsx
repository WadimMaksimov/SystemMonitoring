import * as Styled from './styled';
import icon from './../../../shared/assets/img/userIcon.png';

export const AuthHeader = () => {
  return (
    <Styled.HeaderWrapper>
      <Styled.HeaderIcon src={icon} alt="Logo" />
      <Styled.HeaderTittle>Добро Пожаловать</Styled.HeaderTittle>
      <Styled.HeaderDescription>
        Войдите в свою учетную запись
      </Styled.HeaderDescription>
    </Styled.HeaderWrapper>
  );
};
