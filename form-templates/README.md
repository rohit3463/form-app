# Form Template Examples

This folder contains example form templates in JSON format.

## Quick Start

Use `sample-form.json` in the root directory to test the app immediately.

## Creating Your Own Forms

Copy and modify the sample template to create custom forms for your needs:

```bash
cp ../sample-form.json my-custom-form.json
```

Then edit the questions, options, and settings to match your requirements.

## Form Template Structure

```json
{
  "title": "Form Title",
  "questions": [
    {
      "questionNumber": 1,
      "questionText": "Your question?",
      "questionType": "yes/no | mcq | multiselect",
      "options": [
        {
          "text": "Option text",
          "requiresInput": true/false,
          "inputPlaceholder": "Placeholder for input..."
        }
      ]
    }
  ]
}
```

## Question Types

- **yes/no**: Binary choice (single selection)
- **mcq**: Multiple choice question (single selection)
- **multiselect**: Multiple selections allowed

## Example Use Cases

### Customer Feedback
Use yes/no and multiselect questions to gather feedback about products or services.

### Survey Forms
Combine all question types to create comprehensive surveys.

### Inspection Checklists
Use yes/no questions with required inputs for detailed inspections.

### Registration Forms
Use mcq questions for demographic information and preferences.

## Tips

1. Keep questions clear and concise
2. Use appropriate question types for the data you need
3. Add input requirements for "Other" options
4. Test your form before deploying to users
5. Number questions sequentially for clarity
