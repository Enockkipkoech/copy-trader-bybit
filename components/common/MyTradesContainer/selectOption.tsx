import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

interface OptionType {
  value: string;
  label: string;
  imageSrc?: string;
}

interface CustomDropdownProps {
  options: OptionType[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}

const DropdownContainer = styled.div`
  position: relative;
  width: 100%;
`;

interface CustomSelectProps {
  imageSrc?: string;
}

const CustomSelect = styled.div<CustomSelectProps>`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  padding-left: 40px;
  font-size: 12px;
  background: #28363d;
  color: #8b9199;
  border-radius: 10px;
  cursor: pointer;
  position: relative;
  padding: 15px;
  font-family: "DM Sans";
  outline: none;
  background-image: ${({ imageSrc }: { imageSrc?: string }) =>
    imageSrc
      ? `url(${imageSrc}), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`
      : ""};
  background-size: 20px 20px, 40px 40px;
  background-repeat: no-repeat, no-repeat;
  background-position: 10px center, right 8px center;
  padding-left: ${({ imageSrc }) => (imageSrc ? "40px" : "15px")};
`;

const Arrow = styled.div`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  width: 30px;
  height: 30px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: contain;
`;

const Modal = styled.div`
  position: absolute;
  top: 80px;
  left: 0;
  width: 100%;
  background: #28363d;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  overflow: hidden;
  border: 1px solid #28363d;
`;

const Option = styled.div<{ isActive: boolean }>`
  display: flex;
  align-items: center;
  padding: 12px;
  font-size: 14px;
  color: ${({ isActive }) => (isActive ? "#000" : "#ffffff")};
  background: ${({ isActive }) => (isActive ? "#D6FC3E" : "#222E34")};
  cursor: pointer;
  gap: 8px;
  border-radius: 5px;

  &:hover {
    color: #000;
    background: #d6fc3e99;
    border-radius: 10px;
  }
`;

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  value,
  onChange,
  label,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((option) => option.value === value);

  const handleOptionClick = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <DropdownContainer ref={dropdownRef}>
      <span
        style={{
          fontSize: "12px",
          padding: "3px",
          color: "#BAC2CC",
          display: "flex",
          lineHeight: "16px",
          fontWeight: "400",
          fontFamily: "DM Sans",
        }}
      >
        {label}
      </span>
      <CustomSelect
        onClick={() => setIsOpen(!isOpen)}
        imageSrc={selectedOption?.imageSrc}
      >
        {options.find((option) => option.value === value)?.label || "Select"}
        <Arrow />
      </CustomSelect>
      {isOpen && (
        <Modal>
          {options.map((option) => (
            <Option
              key={option.value}
              isActive={option.value === value}
              onClick={() => handleOptionClick(option.value)}
            >
              {option.imageSrc && (
                <img
                  src={option.imageSrc}
                  alt={option.label}
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                  }}
                />
              )}
              {option.label}
            </Option>
          ))}
        </Modal>
      )}
    </DropdownContainer>
  );
};
