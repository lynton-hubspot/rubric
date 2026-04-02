const placeholderImage = (width, height, loading = 'lazy') => {
  return {
    src: `https://placehold.co/${width}x${height}`,
    width,
    height,
    alt: 'Placeholder Image',
    size_type: 'exact',
    loading,
  };
};

export default placeholderImage;
