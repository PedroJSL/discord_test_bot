const { Events, ChannelType } = require('discord.js');

module.exports = {
    name: Events.GuildMemberAdd,
    execute(client) {
        const user = client.user;
        const msg = `Bienvenido ${user.globalName} es usted un buen putaso.`;
        console.log(msg);
        const channels = client.guild.channels.cache;
        console.log("channels :: ", channels);
        const textChannel = channels.find(c => c.type === ChannelType.GuildText);
        console.log("textChannel :: ", textChannel);
        // .filters(c => c.type === 'text')[0];
        textChannel.send(msg);
    },
};