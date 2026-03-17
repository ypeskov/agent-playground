import { BusinessAnalystAgent } from './businessAnalystAgent';

async function main() {
  // Получаем API ключ из переменной окружения
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    console.error('❌ Ошибка: Установите переменную окружения ANTHROPIC_API_KEY');
    console.log('Пример: export ANTHROPIC_API_KEY=your-api-key');
    process.exit(1);
  }

  const agent = new BusinessAnalystAgent(apiKey);

  // Пример использования
  const requirement = {
    description: `
      Создать систему авторизации пользователей для веб-приложения.
      Пользователи должны иметь возможность регистрироваться с email и паролем,
      входить в систему, восстанавливать пароль через email.
      Необходима защита от брутфорса и валидация email.
    `,
    context: 'Node.js приложение, использующее Express и PostgreSQL',
  };

  console.log('🤖 Бизнес-Аналитик запускает анализ требования...\n');

  try {
    const result = await agent.analyzeRequirement(requirement);
    const formattedOutput = agent.formatTasksForDisplay(result);
    console.log(formattedOutput);

    // Сохраняем результат в JSON для дальнейшего использования
    console.log('\n📝 Результат в JSON формате:');
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('❌ Ошибка:', error);
    process.exit(1);
  }
}

main()
