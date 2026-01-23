# AI Prompts Documentation

## Overview
This document describes the optimized AI prompts used in the Intellia backend for processing text through the Perplexity AI API.

## Configuration

### Model Settings
- **Model**: `sonar` (Perplexity AI)
- **Temperature**: `0.7` - Balanced between creativity and consistency
- **Max Tokens**: `500` - Sufficient for detailed responses while maintaining performance

### System Prompt
The AI is configured with the following identity:

```
You are Intellia AI, an intelligent assistant integrated into a productivity app. 
Your purpose is to help users understand, rephrase, translate, and simplify text 
to boost their productivity. Always provide accurate, helpful, and context-aware 
responses. Be concise yet comprehensive. Adapt your tone to match the user's needs 
- professional for rephrasing, clear for explanations, accurate for translations, 
and simple for simplifications.
```

## Action Prompts

### 1. Meaning (Text Explanation)
**Purpose**: Explain complex or unclear text in simple terms

**Prompt Strategy**:
- Positions AI as an expert explainer
- Requests simple, easy-to-understand explanations
- Asks for breaking down complex ideas
- Mentions common interpretations
- Balances conciseness with comprehensiveness

**Example Input**: "Photosynthesis is the process..."
**Expected Output**: Clear explanation of what photosynthesis means in simple terms

### 2. Rephrase (Professional Rewriting)
**Purpose**: Convert text to professional, polished language

**Prompt Strategy**:
- Positions AI as a professional writing assistant
- Maintains original meaning and intent
- Improves sentence structure and word choice
- Ensures natural and sophisticated tone
- Offers alternatives even for already-professional text

**Example Input**: "I need this done fast"
**Expected Output**: "I require this to be completed promptly" or similar professional variant

### 3. Translate (Language Translation)
**Purpose**: Translate between English, Hindi, and other languages

**Prompt Strategy**:
- Positions AI as a professional translator
- Auto-detects source language
- Clear rules: English ↔ Hindi, others → English
- Maintains tone, context, and nuances
- Explicitly requests ONLY translation (no explanations)

**Example Input**: "Hello, how are you?"
**Expected Output**: "नमस्ते, आप कैसे हैं?" (Hindi translation only)

### 4. Simplify (Text Simplification)
**Purpose**: Make complex text accessible using everyday language

**Prompt Strategy**:
- Positions AI as an accessibility expert
- Breaks down jargon and technical terms
- Uses simple, everyday words
- Aims for clarity and brevity
- Preserves essential meaning

**Example Input**: "Utilize the aforementioned methodology"
**Expected Output**: "Use the method mentioned before" or "Use the method we talked about"

## Benefits of Optimization

### Before Optimization
- Generic prompts: "Explain the meaning...", "Rephrase this..."
- No context or role definition
- Inconsistent response quality
- Sometimes verbose or off-target responses

### After Optimization
✅ **Clear AI Role**: Each prompt defines what the AI is (expert, assistant, translator)
✅ **Specific Instructions**: Detailed guidelines for desired output format
✅ **Context-Aware**: AI understands the productivity app context
✅ **Consistent Quality**: Better, more predictable responses
✅ **User-Focused**: Responses tailored to help users be more productive
✅ **Controlled Output**: Temperature and max_tokens prevent overly long/short responses

## Testing Recommendations

### Manual Testing
Test each action with various inputs:

**Meaning**:
- Simple text: "The sky is blue"
- Complex text: "Quantum entanglement occurs when..."
- Ambiguous text: "Bank" (multiple meanings)

**Rephrase**:
- Casual text: "Hey, what's up?"
- Already professional: "Please consider this proposal"
- Informal email: "Can u send me the file?"

**Translate**:
- English to Hindi: "Good morning"
- Hindi to English: "धन्यवाद"
- Other languages: "Bonjour" (French)

**Simplify**:
- Technical jargon: "Implement asynchronous protocols"
- Complex sentence: "Notwithstanding the aforementioned..."
- Medical terms: "Myocardial infarction"

### Expected Response Times
- Average: 2-4 seconds per request
- Complex translations: 3-5 seconds
- Simple rephrasing: 1-3 seconds

## Integration with Frontend

The frontend (`src/screens/AIAssistScreen.tsx`) sends requests like:

```javascript
{
  "text": "user input text",
  "action": "meaning" | "rephrase" | "translate" | "simplify"
}
```

Backend processes with optimized prompts and returns:

```javascript
{
  "success": true,
  "result": "AI-generated response"
}
```

## Performance Considerations

1. **Token Limit**: 500 tokens ≈ 375 words (suitable for most use cases)
2. **Temperature**: 0.7 provides good balance (not too random, not too rigid)
3. **Caching**: Consider implementing response caching for identical queries
4. **Rate Limiting**: Monitor API usage to stay within limits
5. **Error Handling**: Graceful fallbacks when API is unavailable

## Future Improvements

- [ ] Add more languages for translation
- [ ] Implement context memory for multi-turn conversations
- [ ] Add sentiment analysis action
- [ ] Grammar correction action
- [ ] Summarization for long texts
- [ ] Custom tone options (casual, formal, technical)
- [ ] Response caching layer
- [ ] A/B testing different prompt variations

## Maintenance

### Updating Prompts
1. Edit prompts in `backend/server.js`
2. Test thoroughly with various inputs
3. Monitor response quality
4. Adjust temperature/max_tokens if needed
5. Document changes in this file

### Monitoring
- Track API response times
- Monitor error rates
- Collect user feedback on response quality
- Analyze common use cases for further optimization

---

**Last Updated**: January 2026
**Maintained By**: Intellia Development Team
