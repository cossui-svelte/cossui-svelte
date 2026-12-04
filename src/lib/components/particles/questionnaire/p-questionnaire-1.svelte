<script lang="ts">
  import * as Questionnaire from '#lib/components/ui/questionnaire/index.js';

  const items = [
    {
      name: 'direction',
      required: true,
      prompt: 'What should we prototype next?',
      description: 'Choose a direction or write your own.',
      choices: [
        {
          value: 'delegation',
          label: 'Delegation',
          description: 'Show how work moves to a specialist.'
        },
        {
          value: 'questions',
          label: 'Question prompts',
          description: 'Show choices while the interface waits.'
        },
        { value: 'both', label: 'Both together' }
      ],
      input: { label: 'Another answer', placeholder: 'Type another answer…' }
    },
    {
      name: 'detail',
      required: false,
      prompt: 'How much detail should it include?',
      description: 'Skip this if you are not sure yet.',
      choices: [
        { value: 'focused', label: 'Focused' },
        { value: 'complete', label: 'Complete flow' }
      ]
    }
  ] as const;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const answers = new FormData(event.currentTarget as HTMLFormElement);
    console.log(Object.fromEntries(answers));
  }
</script>

<div class="w-full max-w-md">
  <Questionnaire.Root {items} onSubmit={handleSubmit}>
    <Questionnaire.Progress />
    {#each items as question (question.name)}
      <Questionnaire.Item name={question.name} required={question.required}>
        <Questionnaire.Title>{question.prompt}</Questionnaire.Title>
        <Questionnaire.Description>{question.description}</Questionnaire.Description>
        <Questionnaire.Choices>
          {#each question.choices as choice (choice.value)}
            <Questionnaire.Choice value={choice.value}>
              <span class="font-medium">{choice.label}</span>
              {#if 'description' in choice}
                <Questionnaire.ChoiceDescription
                  >{choice.description}</Questionnaire.ChoiceDescription
                >
              {/if}
            </Questionnaire.Choice>
          {/each}
          {#if 'input' in question}
            <Questionnaire.Input
              aria-label={question.input.label}
              placeholder={question.input.placeholder}
            />
          {/if}
        </Questionnaire.Choices>
        <Questionnaire.Error />
      </Questionnaire.Item>
    {/each}
    <Questionnaire.Actions>
      <Questionnaire.Previous />
      <Questionnaire.Skip />
      <Questionnaire.Next />
      <Questionnaire.Submit />
    </Questionnaire.Actions>
  </Questionnaire.Root>
</div>
