import styled from "styled-components";

export const Container = styled.div`
  background-color: #1b262c;
  border-radius: 10px;
  width: 100%;
  height: 100%;
  // padding: 1.5rem;
`;

export const OverlayContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(27, 38, 44, 0.8);
  backdrop-filter: blur(8px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
`;

export const DetailContainer = styled(Container)`
  color: white;
`;

export const DetailContent = styled(DetailContainer)`
  max-width: 480px;
  width: 100%;
  height: auto;
  max-height: 90vh;
  overflow-y: auto;
  padding: 1.5rem;
  position: relative;
  animation: slideUp 0.3s ease-out;
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Custom scrollbar for webkit browsers */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;


export const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.6);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  margin-bottom: 2rem;
  transition: color 0.2s;

  &:hover {
    color: white;
  }
`;

export const TokenPairHeader = styled.div`
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
`;

export const DetailSection = styled.div`
  background-color: #29363d;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1.5rem;
`;

export const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;

  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

export const DetailLabel = styled.div`
  color: rgba(255, 255, 255, 0.6);
`;

export const DetailValue = styled.div`
  color: rgba(255, 255, 255, 0.8);
`;

export const StatusTag = styled.div`
  color: #0FF317;
  font-weight: 500;
`;

export const DetailSectionTitle = styled.div`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

export const SwapDetailsContainer = styled(DetailSection)`
  margin-bottom: 0;
`;

export const ProviderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
`;

export const ViewOnExplorer = styled.a`
  color: #8B5CF6;
  text-decoration: none;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background-color: rgba(139, 92, 246, 0.1);
  display: block;
  text-align: center;
  margin-top: 1rem;
  
  &:hover {
    background-color: rgba(139, 92, 246, 0.2);
  }
`;

export const DateHeader = styled.div`
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  opacity: 0.8;
  margin-bottom: 0.5rem;
  
  &:first-child {
    margin-top: 0;
  }
`;

export const Header = styled.div`
  font-size: 20px;
  margin-bottom: 1.5rem;
`;

export const Title = styled.h2`
  color: #fff;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;

export const SwapList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
`;

export const SwapItem = styled.div`
  background-color: #29363d;
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  margin-bottom: 0.75rem;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #344147;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

export const TokenIcons = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  padding: 4px;
`;

export const TokenIcon = styled.div<{ $type: 'from' | 'to' }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid #29363d;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  &:last-child {
    margin-left: -16px;
  }
`;

export const ContentWrapper = styled.div`
  flex: 1;
`;

export const SwapInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const SwapTitle = styled.h3`
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  margin: 0;
`;

export const SwapSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin: 4px 0 0 0;
`;

export const AmountInfo = styled.div`
  text-align: right;
`;

export const PositiveAmount = styled.p`
  color: #0FF317;
  font-size: 18px;
  font-weight: 600;
  margin: 0;
`;

export const NegativeAmount = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin: 4px 0 0 0;
`;

export const TimeStamp = styled.p`
  font-size: 12px;
  color: #666;
  margin: 8px 0 0 0;
  font-style: italic;
`;

export const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  color: #666666;
`;

export const NetworkInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
`;