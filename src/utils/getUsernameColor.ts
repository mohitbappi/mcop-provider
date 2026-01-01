const hashString = (str: string) => {
  if (!str) {
    return 0;
  }

  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
};

const intToRGB = (hash: number) => {
  const r = (hash & 0xff0000) >> 16;
  const g = (hash & 0x00ff00) >> 8;
  const b = hash & 0x0000ff;
  return `rgb(${r}, ${g}, ${b})`;
};

export const getUsernameColor = (username: string): string => {
  const hash = hashString(username);
  return intToRGB(hash);
};
