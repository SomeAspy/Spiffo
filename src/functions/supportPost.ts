import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	EmbedBuilder,
	type Message,
} from "discord.js";

const newSupportPostMessage = `
Please continue all discussion about your problem in this channel!

Keep in mind everyone who helps you with your problems are volunteers, and are not required to do so

If you do not get a response, you are probably not being ignored, we simply do not have any solution for your problem

SalemTechsperts and members of the server are not responsible for any further damage caused by following given advice.

# Rules
1. Do NOT ping <@&1365434524959510528> for help, only ping for moderation related issues
2. Do NOT make multiple posts for your issue

# Tips/Recommendations
1. In addition to model number, provide specs if it applies to your device
2. Include relevant error logs if applicable
3. Explain what lead up to the problem
4. Explain what you have already tried
5. Search the posts for your problem to see if it has already been solved
6. Do research into your problem beforehand
[More tips from iFixit](https://www.ifixit.com/Info/Asking_Great_Questions)
`;

export const pingSupportButton = new ButtonBuilder()
	.setCustomId("support.pingHelpers")
	.setStyle(ButtonStyle.Primary)
	.setEmoji("📣")
	.setLabel("Ping Support Helpers");

export const markSolvedButton = new ButtonBuilder()
	.setCustomId("support.solved")
	.setStyle(ButtonStyle.Success)
	.setEmoji("✅")
	.setLabel("Mark as Solved");

export async function supportPost(message: Message) {
	if (message.content.startsWith(".ignore")) {
		return;
	}

	const title = message.cleanContent.slice(0, 50);

	const embed = new EmbedBuilder()
		.setTitle(`Hi ${message.author.displayName}!`)
		.setDescription(newSupportPostMessage);

	const buttons = new ActionRowBuilder<ButtonBuilder>().addComponents([
		pingSupportButton,
		markSolvedButton,
	]);

	await message.startThread({ name: title }).then(async (thread) => {
		await thread
			.send({
				content: `<@${message.author.id}>`,
				embeds: [embed],
				components: [buttons],
			})
			.then((message) => {
				message.pin();
			});
	});
}
