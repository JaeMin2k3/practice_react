export type props1 = {
  numberList: string[],
  renderHello: () => void,
  state: boolean
}
export type Account = {
  username: string,
  password: string
}

export type HelloProp = {
  name: string,
  age: number
}

export type ButtonProp = {
  label: string,
  color?: string,
  onclick?: () => void
}
export type ChildButtonProp = {
  onclick: (data: string) => void;
}
export type TemperatureInputProp = {
  onclick: (data: string) => void
}

export type Theme = 'light' | 'dark';

export type ThemeContextType = {
  theme: Theme,
  setTheme1: () => void;
}

export type User = {
  user: string,
  email: string
}

export type UserContextType = {
  user: User | null,
  setUser: (user: User | null) => void;
}