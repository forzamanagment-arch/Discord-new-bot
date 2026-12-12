import 'dotenv/config';
import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Client,
  ContainerBuilder,
  Events,
  GatewayIntentBits,
  MessageFlags,
  REST,
  Routes,
  SlashCommandBuilder,
  TextDisplayBuilder,
} from 'discord.js';

const { DISCORD_TOKEN, DISCORD_CLIENT_ID } = process.env;

if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) {
  console.error('Missing DISCORD_TOKEN or DISCORD_CLIENT_ID environment variables.');
  process.exit(1);
}

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check whether the bot is online.'),
  new SlashCommandBuilder()
    .setName('panel')
    .setDescription('Post the Components V2 control panel.'),
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(DISCORD_TOKEN);
await rest.put(Routes.applicationCommands(DISCORD_CLIENT_ID), { body: commands });

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

function createV2Message(text, accentColor = 0x5865f2) {
  const container = new ContainerBuilder()
    .setAccentColor(accentColor)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(text),
    );

  return {
    flags: MessageFlags.IsComponentsV2,
    components: [container],
    allowedMentions: { parse: [] },
  };
}

function createPanel() {
  const container = new ContainerBuilder()
    .setAccentColor(0x5865f2)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        '# Control Panel\nБазовая панель Discord-бота.',
      ),
      new TextDisplayBuilder().setContent(
        'Выберите действие ниже. Сейчас доступна только проверка состояния бота.',
      ),
    )
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('panel_check_status')
          .setLabel('Проверить статус')
          .setStyle(ButtonStyle.Primary),
      ),
    );

  return {
    flags: MessageFlags.IsComponentsV2,
    components: [container],
    allowedMentions: { parse: [] },
  };
}

client.once(Events.ClientReady, ready => {
  console.log(`Logged in as ${ready.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
  try {
    if (interaction.isChatInputCommand()) {
      if (interaction.commandName === 'ping') {
        await interaction.reply({
          ...createV2Message('## Pong!\nБот работает и отвечает на команды.', 0x57f287),
          flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
        });
        return;
      }

      if (interaction.commandName === 'panel') {
        await interaction.reply(createPanel());
        return;
      }
    }

    if (interaction.isButton() && interaction.customId === 'panel_check_status') {
      await interaction.reply({
        ...createV2Message('## Система работает\nБот получил нажатие кнопки и успешно обработал взаимодействие.', 0x57f287),
        flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
      });
    }
  } catch (error) {
    console.error('Interaction error:', error);

    if (interaction.isRepliable() && !interaction.replied && !interaction.deferred) {
      await interaction.reply({
        ...createV2Message('## Ошибка обработки\\nНе удалось выполнить действие. Проверьте логи бота.', 0xed4245),
        flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
      }).catch(console.error);
    }
  }
});

client.on(Events.Error, error => {
  console.error('Discord client error:', error);
});

await client.login(DISCORD_TOKEN);
