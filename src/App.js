import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    itemName: '',
    condition: '',
    category: '',
    originalPrice: '',
    shortDescription: '',
    image: null,
    platform: 'general'
  });

  const [listing, setListing] = useState(null);
  const [aiVariations, setAiVariations] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [copySuccess, setCopySuccess] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [selectedVariation, setSelectedVariation] = useState(0);

  const conditionOptions = ['New', 'Like New', 'Good', 'Fair'];
  const categoryOptions = ['Electronics', 'Shoes', 'Bags', 'Books', 'Clothing', 'Home & Garden', 'Sports', 'Other'];
  const platformOptions = [
    { value: 'general', label: '🌐 General' },
    { value: 'facebook', label: '📘 Facebook Marketplace' },
    { value: 'ebay', label: '🛍️ eBay' },
    { value: 'mercari', label: '📦 Mercari/Poshmark' },
    { value: 'craigslist', label: '📝 Craigslist' }
  ];

  const depreciationFactors = {
    'New': 0.9,
    'Like New': 0.8,
    'Good': 0.6,
    'Fair': 0.4
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));

      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateWithAI = async (itemName, condition, category, originalPrice, shortDescription, platform) => {
    // Check if we have a real API key
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

    if (apiKey && apiKey !== 'your_api_key_here') {
      // Use real Gemini API
      try {
        const platformStyles = {
          general: "professional and versatile",
          facebook: "casual and friendly, perfect for local buyers",
          ebay: "detailed and professional with selling points",
          mercari: "trendy and fashion-forward",
          craigslist: "straightforward and no-nonsense"
        };

        const prompt = `
        Create a compelling resell listing for:
        - Item: ${itemName}
        - Condition: ${condition}
        - Category: ${category}
        - Original Price: $${originalPrice}
        - Additional Info: ${shortDescription || 'None provided'}
        - Platform: ${platform} (use ${platformStyles[platform]} tone)

        Generate 3 different variations:
        1. SHORT VERSION (1-2 sentences, punchy and direct)
        2. MEDIUM VERSION (3-4 sentences, balanced detail)
        3. DETAILED VERSION (5-6 sentences, comprehensive and persuasive)

        For each variation, also suggest 5-7 relevant hashtags that would work well on ${platform}.

        Format your response as JSON:
        {
          "variations": [
            {
              "type": "short",
              "title": "Suggested title",
              "description": "Description text",
              "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
              "sellingPoints": ["point1", "point2", "point3"]
            },
            {
              "type": "medium",
              "title": "Suggested title",
              "description": "Description text",
              "tags": ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6"],
              "sellingPoints": ["point1", "point2", "point3", "point4"]
            },
            {
              "type": "detailed",
              "title": "Suggested title",
              "description": "Description text",
              "tags": ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7"],
              "sellingPoints": ["point1", "point2", "point3", "point4", "point5"]
            }
          ]
        }

        Make the content engaging, honest about condition, and optimized for ${platform}. Focus on value proposition and buyer benefits.
        `;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }]
          })
        });

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No valid JSON found in response');
        }
      } catch (error) {
        console.error('Real AI Error:', error);
        // Fall back to mock response
      }
    }

    // Mock AI response for demo or fallback
    const platformStyles = {
      general: "professional and versatile",
      facebook: "casual and friendly, perfect for local buyers",
      ebay: "detailed and professional with selling points",
      mercari: "trendy and fashion-forward",
      craigslist: "straightforward and no-nonsense"
    };

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const baseWords = itemName.toLowerCase().split(' ').filter(word => word.length > 2);
    const categoryTags = {
      'Electronics': ['Tech', 'Gadget', 'Device', 'Digital'],
      'Shoes': ['Footwear', 'Fashion', 'Style', 'Comfort'],
      'Bags': ['Accessory', 'Fashion', 'Style', 'Leather'],
      'Books': ['Literature', 'Reading', 'Education', 'Knowledge'],
      'Clothing': ['Fashion', 'Style', 'Apparel', 'Wardrobe'],
      'Home & Garden': ['Home', 'Decor', 'Garden', 'Living'],
      'Sports': ['Fitness', 'Athletic', 'Exercise', 'Sports'],
      'Other': ['Unique', 'Rare', 'Collectible', 'Special']
    };

    const conditionDescriptors = {
      'New': 'brand new',
      'Like New': 'excellent',
      'Good': 'great',
      'Fair': 'decent'
    };

    const platformTones = {
      facebook: "Hey there! ",
      ebay: "Professional listing: ",
      mercari: "✨ Trendy find: ",
      craigslist: "For sale: ",
      general: ""
    };

    const mockResponse = {
      variations: [
        {
          type: "short",
          title: `${itemName} - ${condition} Condition`,
          description: `${platformTones[platform]}${condition} ${itemName} in ${conditionDescriptors[condition]} shape! ${shortDescription ? shortDescription + ' ' : ''}Perfect for someone looking for quality ${category.toLowerCase()}.`,
          tags: [category, ...baseWords.slice(0, 2).map(w => w.charAt(0).toUpperCase() + w.slice(1)), condition !== 'New' ? 'Used' : 'New', 'Deal'],
          sellingPoints: [
            `${condition} condition maintained`,
            "Ready to ship immediately",
            "Great value for money"
          ]
        },
        {
          type: "medium",
          title: `${itemName} - ${condition} Condition | ${category}`,
          description: `${platformTones[platform]}Looking to sell this ${condition.toLowerCase()} ${itemName}! ${shortDescription ? shortDescription + ' ' : ''}This ${category.toLowerCase()} item has been well-maintained and is ready for its next owner. Perfect for anyone seeking quality ${category.toLowerCase()} at a great price. Don't miss out on this ${platformStyles[platform]} deal!`,
          tags: [category, ...baseWords.slice(0, 3).map(w => w.charAt(0).toUpperCase() + w.slice(1)), condition !== 'New' ? 'Used' : 'New', 'Quality', 'Deal'],
          sellingPoints: [
            `${condition} condition with care`,
            "Well-maintained and ready to use",
            "Great value compared to retail",
            "Fast and secure shipping"
          ]
        },
        {
          type: "detailed",
          title: `${itemName} - ${condition} Condition | Premium ${category}`,
          description: `${platformTones[platform]}Excellent ${itemName} available for sale! ${shortDescription ? shortDescription + ' ' : ''}This ${condition.toLowerCase()} ${category.toLowerCase()} item represents outstanding value for discerning buyers. Whether you're upgrading your collection or finding the perfect ${category.toLowerCase()}, this piece delivers both quality and affordability. The ${condition.toLowerCase()} condition ensures you're getting a reliable product that will serve you well. Originally priced at $${originalPrice}, this is your chance to own quality ${category.toLowerCase()} at a fraction of the cost!`,
          tags: [category, ...baseWords.slice(0, 3).map(w => w.charAt(0).toUpperCase() + w.slice(1)), ...(categoryTags[category] || []).slice(0, 2), condition !== 'New' ? 'Used' : 'New', 'Premium'],
          sellingPoints: [
            `Maintained in ${condition.toLowerCase()} condition`,
            "Excellent value compared to retail pricing",
            "Perfect for collectors and everyday users",
            "Fast, secure packaging and shipping",
            "Trusted seller with quality guarantee"
          ]
        }
      ]
    };

    return mockResponse;
  };

  const generateTags = (itemName, category) => {
    const tags = new Set();
    tags.add(category);

    const words = itemName.toLowerCase().split(' ');
    words.forEach(word => {
      if (word.length > 2) {
        tags.add(word.charAt(0).toUpperCase() + word.slice(1));
      }
    });

    const categoryTags = {
      'Electronics': ['Tech', 'Gadget', 'Device'],
      'Shoes': ['Footwear', 'Fashion', 'Style'],
      'Bags': ['Accessory', 'Fashion', 'Style'],
      'Books': ['Literature', 'Reading', 'Education'],
      'Clothing': ['Fashion', 'Style', 'Apparel'],
      'Other': ['Preloved', 'Secondhand']
    };

    if (categoryTags[category]) {
      categoryTags[category].forEach(tag => tags.add(tag));
    }

    if (formData.condition !== 'New') {
      tags.add('Used');
    }

    return Array.from(tags).slice(0, 5);
  };

  const calculateSuggestedPrice = (originalPrice, condition) => {
    const factor = depreciationFactors[condition] || 0.5;
    return Math.round(originalPrice * factor);
  };

  const copyToClipboard = async (text, section) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(prev => ({ ...prev, [section]: true }));
      setTimeout(() => {
        setCopySuccess(prev => ({ ...prev, [section]: false }));
      }, 2000);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopySuccess(prev => ({ ...prev, [section]: true }));
      setTimeout(() => {
        setCopySuccess(prev => ({ ...prev, [section]: false }));
      }, 2000);
    }
  };

  const handleSubmit = async () => {
    if (!formData.itemName || !formData.condition || !formData.category || !formData.originalPrice) {
      alert('Please fill in all required fields');
      return;
    }

    setIsGenerating(true);
    setAiError(null);

    try {
      // Generate AI variations
      const aiResponse = await generateWithAI(
        formData.itemName,
        formData.condition,
        formData.category,
        formData.originalPrice,
        formData.shortDescription,
        formData.platform
      );

      setAiVariations(aiResponse.variations);
      setSelectedVariation(0);

      // Create basic listing with first AI variation
      const firstVariation = aiResponse.variations[0];
      const suggestedPrice = calculateSuggestedPrice(parseFloat(formData.originalPrice), formData.condition);

      const newListing = {
        title: firstVariation.title,
        description: firstVariation.description,
        originalPrice: parseFloat(formData.originalPrice),
        suggestedPrice: suggestedPrice,
        tags: firstVariation.tags,
        sellingPoints: firstVariation.sellingPoints,
        image: imagePreview,
        condition: formData.condition,
        category: formData.category,
        platform: formData.platform,
        isAIGenerated: true
      };

      setListing(newListing);

    } catch (error) {
      console.error('AI Generation Error:', error);
      setAiError(error.message);

      // Fallback to basic generation
      const tags = generateTags(formData.itemName, formData.category);
      const suggestedPrice = calculateSuggestedPrice(parseFloat(formData.originalPrice), formData.condition);

      const basicListing = {
        title: `${formData.itemName} – ${formData.condition} Condition`,
        description: `A ${formData.condition} ${formData.itemName} in the ${formData.category} category.${formData.shortDescription ? ` ${formData.shortDescription}` : ''}`,
        originalPrice: parseFloat(formData.originalPrice),
        suggestedPrice: suggestedPrice,
        tags: tags,
        image: imagePreview,
        condition: formData.condition,
        category: formData.category,
        platform: formData.platform,
        isAIGenerated: false
      };

      setListing(basicListing);
    } finally {
      setIsGenerating(false);
    }
  };

  const switchVariation = (index) => {
    if (aiVariations[index] && listing) {
      setSelectedVariation(index);
      const variation = aiVariations[index];
      setListing(prev => ({
        ...prev,
        title: variation.title,
        description: variation.description,
        tags: variation.tags,
        sellingPoints: variation.sellingPoints
      }));
    }
  };

  const regenerateAI = async () => {
    if (!formData.itemName || !formData.condition || !formData.category || !formData.originalPrice) {
      alert('Please fill in all required fields first');
      return;
    }

    setIsGenerating(true);
    setAiError(null);

    try {
      const aiResponse = await generateWithAI(
        formData.itemName,
        formData.condition,
        formData.category,
        formData.originalPrice,
        formData.shortDescription,
        formData.platform
      );

      setAiVariations(aiResponse.variations);
      setSelectedVariation(0);

      if (listing) {
        const firstVariation = aiResponse.variations[0];
        setListing(prev => ({
          ...prev,
          title: firstVariation.title,
          description: firstVariation.description,
          tags: firstVariation.tags,
          sellingPoints: firstVariation.sellingPoints,
          isAIGenerated: true
        }));
      }
    } catch (error) {
      setAiError(error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const resetForm = () => {
    setFormData({
      itemName: '',
      condition: '',
      category: '',
      originalPrice: '',
      shortDescription: '',
      image: null,
      platform: 'general'
    });
    setImagePreview(null);
    setListing(null);
    setAiVariations([]);
    setCopySuccess({});
    setAiError(null);
    setSelectedVariation(0);
  };

  const copyFullListing = () => {
    if (!listing) return;

    const sellingPointsText = listing.sellingPoints ?
      `\n\nKey Features:\n${listing.sellingPoints.map(point => `• ${point}`).join('\n')}` : '';

    const fullText = `${listing.title}

${listing.description}${sellingPointsText}

Price: $${listing.suggestedPrice} (originally $${listing.originalPrice})

Tags: ${listing.tags.map(tag => '#' + tag).join(' ')}

Condition: ${listing.condition}
Category: ${listing.category}${listing.isAIGenerated ? '\n\n✨ Enhanced with AI' : ''}`;

    copyToClipboard(fullText, 'full');
  };

  return (
    <div className="container">
      <div className="max-width">
        <h1 className="title">
          🤖 AI-Powered Second-hand Listing Generator
        </h1>

        <div className="grid">
          {/* Form Section */}
          <div className="card">
            <h2 className="card-title">Create Your AI-Enhanced Listing</h2>

            <div>
              <div className="form-group">
                <label className="form-label">Item Name *</label>
                <input
                  type="text"
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleInputChange}
                  placeholder="e.g., iPhone 12 Pro Max"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Platform Target *</label>
                <select
                  name="platform"
                  value={formData.platform}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  {platformOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label className="form-label">Condition *</label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select condition</option>
                    {conditionOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select category</option>
                    {categoryOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Original Price ($) *</label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  placeholder="800"
                  min="0"
                  step="0.01"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Additional Details (Optional - helps AI generate better content)</label>
                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleInputChange}
                  placeholder="e.g., Still works perfectly, minor scratches on back, includes original box and charger"
                  className="form-textarea"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Upload Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="image-preview"
                  />
                )}
              </div>

              <div className="button-group">
                <button
                  onClick={handleSubmit}
                  disabled={isGenerating}
                  className="btn-primary"
                  style={{
                    background: isGenerating
                      ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    cursor: isGenerating ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {isGenerating ? (
                    <>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        border: '2px solid #ffffff3d',
                        borderTop: '2px solid #ffffff',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }} />
                      Generating with AI...
                    </>
                  ) : (
                    <>🤖 Generate AI Listing</>
                  )}
                </button>
                <button onClick={resetForm} className="btn-secondary">
                  Reset
                </button>
              </div>
            </div>

            {aiError && (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '0.5rem',
                color: '#dc2626',
                fontSize: '0.875rem'
              }}>
                <strong>AI Note:</strong> {aiError.includes('API key') ? 'Using demo mode - add your Gemini API key for real AI!' : aiError}
                <br />
                <small>The generated listing still looks great!</small>
              </div>
            )}
          </div>

          {/* Listing Card Section */}
          <div className="card">
            <div className="card-title">
              {listing?.isAIGenerated ? '🤖 AI-Enhanced Listing' : '📝 Generated Listing'}
              {listing && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {listing.isAIGenerated && (
                    <button
                      onClick={regenerateAI}
                      disabled={isGenerating}
                      className="btn-copy"
                      style={{
                        background: '#8b5cf6',
                        opacity: isGenerating ? 0.5 : 1
                      }}
                    >
                      {isGenerating ? '...' : '🔄 Regenerate'}
                    </button>
                  )}
                  <button onClick={copyFullListing} className="btn-copy-all">
                    {copySuccess.full ? '✓ Copied!' : 'Copy All'}
                  </button>
                </div>
              )}
            </div>

            {listing ? (
              <div>
                {/* AI Variation Selector */}
                {aiVariations.length > 0 && (
                  <div style={{
                    marginBottom: '1.5rem',
                    padding: '1rem',
                    background: '#f0f9ff',
                    borderRadius: '0.75rem',
                    border: '1px solid #bae6fd'
                  }}>
                    <h4 style={{
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#0369a1',
                      marginBottom: '0.75rem'
                    }}>
                      ✨ AI Generated Variations
                    </h4>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {aiVariations.map((variation, index) => (
                        <button
                          key={index}
                          onClick={() => switchVariation(index)}
                          style={{
                            padding: '0.5rem 0.75rem',
                            border: selectedVariation === index ? '2px solid #0369a1' : '1px solid #bae6fd',
                            background: selectedVariation === index ? '#0369a1' : 'white',
                            color: selectedVariation === index ? 'white' : '#0369a1',
                            borderRadius: '0.5rem',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            cursor: 'pointer',
                            textTransform: 'capitalize'
                          }}
                        >
                          {variation.type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Image Section */}
                {listing.image && (
                  <div className="listing-section">
                    <div className="section-header">
                      <h4 className="section-title">📷 Photo</h4>
                    </div>
                    <div className="section-content">
                      <div className="listing-image">
                        <img src={listing.image} alt={listing.title} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Title Section */}
                <div className="listing-section">
                  <div className="section-header">
                    <h4 className="section-title">📝 Listing Title</h4>
                    <button
                      onClick={() => copyToClipboard(listing.title, 'title')}
                      className="btn-copy"
                    >
                      {copySuccess.title ? '✓' : 'Copy'}
                    </button>
                  </div>
                  <div className="section-content">
                    <div className="listing-title-text">{listing.title}</div>
                  </div>
                </div>

                {/* Description Section */}
                <div className="listing-section">
                  <div className="section-header">
                    <h4 className="section-title">📄 Description</h4>
                    <button
                      onClick={() => copyToClipboard(listing.description, 'description')}
                      className="btn-copy"
                    >
                      {copySuccess.description ? '✓' : 'Copy'}
                    </button>
                  </div>
                  <div className="section-content">
                    <p className="listing-description-text">{listing.description}</p>
                  </div>
                </div>

                {/* Selling Points Section (AI-generated) */}
                {listing.sellingPoints && listing.sellingPoints.length > 0 && (
                  <div className="listing-section">
                    <div className="section-header">
                      <h4 className="section-title">⭐ Key Selling Points</h4>
                      <button
                        onClick={() => copyToClipboard(listing.sellingPoints.map(point => `• ${point}`).join('\n'), 'sellingPoints')}
                        className="btn-copy"
                      >
                        {copySuccess.sellingPoints ? '✓' : 'Copy'}
                      </button>
                    </div>
                    <div className="section-content">
                      <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#4b5563' }}>
                        {listing.sellingPoints.map((point, index) => (
                          <li key={index} style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Price Section */}
                <div className="listing-section">
                  <div className="section-header">
                    <h4 className="section-title">💰 Pricing</h4>
                    <button
                      onClick={() => copyToClipboard(`$${listing.suggestedPrice}`, 'price')}
                      className="btn-copy"
                    >
                      {copySuccess.price ? '✓' : 'Copy'}
                    </button>
                  </div>
                  <div className="section-content">
                    <div className="price-section">
                      <div className="price-content">
                        <div className="suggested-price">${listing.suggestedPrice}</div>
                        <div className="original-price">Originally ${listing.originalPrice}</div>
                      </div>
                    </div>
                    <div className="price-note">
                      <small>💡 <strong>Note:</strong> Suggested price is based on original price and condition (New: 90%, Like New: 80%, Good: 60%, Fair: 40%)</small>
                    </div>
                  </div>
                </div>

                {/* Tags Section */}
                <div className="listing-section">
                  <div className="section-header">
                    <h4 className="section-title">🏷️ Tags</h4>
                    <button
                      onClick={() => copyToClipboard(listing.tags.map(tag => '#' + tag).join(' '), 'tags')}
                      className="btn-copy"
                    >
                      {copySuccess.tags ? '✓' : 'Copy'}
                    </button>
                  </div>
                  <div className="section-content">
                    <div className="tags-container">
                      {listing.tags.map((tag, index) => (
                        <span key={index} className="tag">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Item Details Section */}
                <div className="listing-section">
                  <div className="section-header">
                    <h4 className="section-title">ℹ️ Item Details</h4>
                  </div>
                  <div className="section-content">
                    <div className="metadata">
                      <div className="detail-item">
                        <span className="detail-label">Condition:</span>
                        <span className="detail-value">{listing.condition}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Category:</span>
                        <span className="detail-value">{listing.category}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Optimized for:</span>
                        <span className="detail-value">
                          {platformOptions.find(p => p.value === listing.platform)?.label || listing.platform}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="placeholder">
                <div className="placeholder-icon">🤖</div>
                <p>Fill out the form to generate your AI-enhanced listing</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;