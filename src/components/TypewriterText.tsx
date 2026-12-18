import { Typography, TypographyProps } from '@mui/material';
import { ReactNode, useEffect, useState } from 'react';
import { keyframes } from '@emotion/react';

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

type TypewriterTextProps = TypographyProps & {
  children: string;
  typingSpeed?: number; // ms per character
  deletingSpeed?: number; // ms per character when deleting
  pause?: number; // pause before deleting
  loop?: boolean;
  dataTestId?: string;
};

export default function TypewriterText({
  children,
  typingSpeed = 100,
  deletingSpeed = 50,
  pause = 2000,
  loop = true,
  dataTestId = 'typewriter',
  ...typographyProps
}: TypewriterTextProps): ReactNode {
  const [displayedText, setDisplayedText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect((): (() => void) => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayedText.length < children.length) {
      timeout = setTimeout(() => {
        setDisplayedText(children.substring(0, displayedText.length + 1));
      }, typingSpeed);
    } else if (deleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(children.substring(0, displayedText.length - 1));
      }, deletingSpeed);
    } else if (!deleting && displayedText.length === children.length) {
      timeout = setTimeout(() => {
        setDeleting(true);
      }, pause);
    } else if (deleting && displayedText.length === 0 && loop) {
      setDeleting(false);
    }

    return () => {
      clearTimeout(timeout);
    };
  }, [
    children,
    displayedText,
    deleting,
    typingSpeed,
    deletingSpeed,
    pause,
    loop,
  ]);

  return (
    <Typography component='span' {...typographyProps} data-testid={dataTestId}>
      <span data-testid={`${dataTestId}-content`}>{displayedText}</span>
      <span
        data-testid={`${dataTestId}-cursor`}
        style={{
          display: 'inline-block',
          width: '0.3ch',
          height: '1em',
          backgroundColor: 'currentColor',
          marginLeft: '2px',
          animation: `${blink} 1s step-start infinite`,
        }}
      />
    </Typography>
  );
}
