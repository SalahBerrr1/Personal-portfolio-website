// frontend/lib/data/testimonials.js

// Static testimonials data
const staticTestimonials = [
  { id: '1', name: 'Zakaria Bouaissa', title: 'CTO of Startup', rating: 5, comment: 'Excellent work! Highly recommended.' },
  { id: '2', name: 'Rana Jamil', title: 'Project Manager', rating: 4, comment: 'Great communication and quality.' },
  { id: '3', name: 'Salah BenMesoud', title: 'CTO of Startup', rating: 5, comment: 'Delivered beyond expectations!' },
];

export async function getAllTestimonials(limit = 5) {
  try {
    // Return limited testimonials based on the limit parameter
    return staticTestimonials.slice(0, limit);
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return staticTestimonials.slice(0, 5);
  }
}

export async function getTestimonialStats() {
  try {
    // Get all testimonials (or you could use getAllTestimonials() if you want to respect limit)
    const data = staticTestimonials;

    if (!data || data.length === 0) {
      return {
        satisfactionPercentage: 0,
        averageRating: 0,
        totalTestimonials: 0
      };
    }

    const validRatings = data
      .map(t => Number(t.rating))
      .filter(rating => !isNaN(rating) && rating >= 0 && rating <= 5);

    if (validRatings.length === 0) {
      return {
        satisfactionPercentage: 95,
        averageRating: 4.8,
        totalTestimonials: data.length
      };
    }

    const totalRating = validRatings.reduce((sum, rating) => sum + rating, 0);
    const averageRating = totalRating / validRatings.length;
    const satisfactionPercentage = Math.round((averageRating / 5) * 100);

    return {
      satisfactionPercentage,
      averageRating: Number(averageRating.toFixed(1)),
      totalTestimonials: data.length
    };

  } catch (error) {
    console.error('Error calculating testimonial stats:', error);
    return {
      satisfactionPercentage: 95,
      averageRating: 4.8,
      totalTestimonials: staticTestimonials.length
    };
  }
}
