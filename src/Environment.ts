function development(): boolean {
  return import.meta.env.VITE_DEV === 'true';
}

const Environment = {
  _private: {
    development,
  },
};

export default Environment;
