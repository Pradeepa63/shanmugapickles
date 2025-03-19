
const FeaturesSection = () => {
  const features = [
    {
      title: "Small Batch Production",
      description: "Each jar of pickles is made in small batches to ensure quality and consistency.",
      icon: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Local Ingredients",
      description: "We source our cucumbers and herbs from local farms to support our community.",
      icon: "https://images.unsplash.com/photo-1598170845058-cbf7da33a197?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Traditional Methods",
      description: "We use time-tested fermentation and pickling techniques passed down through generations.",
      icon: "https://images.unsplash.com/photo-1607369576921-df33b5b4be1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="heading-lg text-pickle-800 mb-2 md:mb-4">Why Choose Our Pickles?</h2>
          <p className="text-pickle-600 max-w-2xl mx-auto">
            We're passionate about creating the perfect pickle experience with quality ingredients and traditional methods.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-4 md:mb-6">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display text-lg md:text-xl font-medium text-pickle-800 mb-2 md:mb-3">
                {feature.title}
              </h3>
              <p className="text-pickle-600 text-sm md:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
