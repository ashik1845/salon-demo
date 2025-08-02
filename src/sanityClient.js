import sanityClient from '@sanity/client';

export default sanityClient({
  projectId: 'iza8gbn9', // replace with actual projectId
  dataset: 'production',
  useCdn: true,
  apiVersion: '2023-01-01', // recommended to set
});
