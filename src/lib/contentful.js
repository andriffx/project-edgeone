import { createClient } from 'contentful';

export const client = createClient({
  space: 'hty7et4ndgqx',
  accessToken: 'OXGp5TvIJaoP-_s62Ky0axCMFhFTVflizf_l7oKzuJ8',
});

export const getParfumes = async () => {
  try {
    const response = await client.getEntries({
      content_type: 'parfumes',
    });
    return response.items.map(item => ({
      id: item.sys.id,
      name: item.fields.name,
      description: item.fields.description,
      price: item.fields.price,
      category: item.fields.category,
      image: item.fields.images || null,
      featured: item.fields.featured === "Yes",
    }));
  } catch (error) {
    console.error('Error fetching parfumes:', error);
    return [];
  }
};
