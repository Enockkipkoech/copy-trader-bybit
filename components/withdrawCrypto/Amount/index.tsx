import React, { useMemo, useState } from 'react';
import { BottomContainer, Container, ContinueButton, Currency, ErrorMessage, FeeItem, Input, InputGroup, InputWrapper, Label, Title } from './styles';
import { useRouter } from 'next/router';



interface FeeInfo {
    networkFee: number;
    withdrawalFee: number;
}

const Amount: React.FC = () => {
    const router = useRouter();

    const [address, setAddress] = useState('');
    const [amount, setAmount] = useState('');
    const [showError, setShowError] = useState(false);

    const fees: FeeInfo = useMemo(() => ({
        networkFee: amount ? parseFloat(amount) * 0.01 : 0,
        withdrawalFee: 0.05
    }), [amount]);
    

    const handleContinue = () => {

        const numAmount = parseFloat(amount);
        if (!amount || numAmount < 35) {
            setShowError(true);
            return;
        }
        setShowError(false);
        router.push(`/withdraw/${router.query.symbol}/track`);

    };

    
    return (

        <Container>
            <Title>Withdraw USDT</Title>
            <InputGroup>
                <Label>
                    <span>Enter Address</span>
                </Label>
                <InputWrapper>
                    <Input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="0xg4tey244"
                    />
                </InputWrapper>
            </InputGroup>

            <InputGroup>
                <Label>
                    <span>Enter Amount</span>
                    <span>Min. 35 USDT</span>
                </Label>
                <InputWrapper>
                    <Input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="40.00"
                    />
                    <Currency>USDT</Currency>
                </InputWrapper>
            </InputGroup>

            <FeeItem>
                <span>Network Fees</span>
                <span>{fees.networkFee.toFixed(2)} USDT</span>
            </FeeItem>

            <FeeItem>
                <span>Withdrawal Fees</span>
                <span>{fees.withdrawalFee.toFixed(2)} USDT</span>
            </FeeItem>
            {showError && (
                <ErrorMessage>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z" 
                              fill="#FF3B30"/>
                    </svg>
                    <span>Insufficient Funds</span>
                </ErrorMessage>
            )}
            <BottomContainer>
                <ContinueButton onClick={handleContinue}>
                    Withdraw
                </ContinueButton>
            </BottomContainer>
        </Container>
    );
};
export default Amount;