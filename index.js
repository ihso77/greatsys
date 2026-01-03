const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, PermissionFlagsBits, ActivityType } = require('discord.js');
const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice');
require('dotenv').config();

const VOICE_CHANNEL_ID = '1454050373332635773';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.once('ready', () => {
    console.log(`تم تشغيل البوت: ${client.user.tag}`);
    
    client.user.setPresence({
        activities: [{ name: '.gg/408', type: ActivityType.Watching }],
        status: 'idle'
    });

    // الانضمام للروم الصوتي عند تشغيل البوت
    joinVoiceChannelAuto();

    const commands = [
        {
            name: 'help',
            description: 'عرض قائمة المساعدة'
        },
        {
            name: 'user',
            description: 'معلومات عن عضو',
            options: [{
                name: 'عضو',
                type: 6,
                description: 'اختر العضو',
                required: false
            }]
        },
        {
            name: 'server',
            description: 'معلومات عن السيرفر'
        },
        {
            name: 'avatar',
            description: 'صورة عضو',
            options: [{
                name: 'عضو',
                type: 6,
                description: 'اختر العضو',
                required: false
            }]
        },
        {
            name: 'banner',
            description: 'بانر السيرفر'
        },
        {
            name: 'icon',
            description: 'ايقونة السيرفر'
        },
        {
            name: 'members',
            description: 'عدد الاعضاء'
        },
        {
            name: 'roles',
            description: 'رتب السيرفر'
        },
        {
            name: 'timeout',
            description: 'عزل عضو مؤقتاً',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'مدة',
                    type: 4,
                    description: 'المدة بالدقائق',
                    required: true
                },
                {
                    name: 'سبب',
                    type: 3,
                    description: 'السبب',
                    required: false
                }
            ]
        },
        {
            name: 'warn',
            description: 'تحذير عضو',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'سبب',
                    type: 3,
                    description: 'السبب',
                    required: true
                }
            ]
        },
        {
            name: 'ban',
            description: 'حظر عضو نهائياً',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'سبب',
                    type: 3,
                    description: 'السبب',
                    required: false
                }
            ]
        },
        {
            name: 'kick',
            description: 'طرد عضو',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'سبب',
                    type: 3,
                    description: 'السبب',
                    required: false
                }
            ]
        },
        {
            name: 'clear',
            description: 'مسح رسائل',
            options: [{
                name: 'عدد',
                type: 4,
                description: 'عدد الرسائل (1-100)',
                required: true
            }]
        },
        {
            name: 'unban',
            description: 'فك الحظر عن عضو',
            options: [{
                name: 'ايدي',
                type: 3,
                description: 'ايدي العضو المحظور',
                required: true
            }]
        },
        {
            name: 'lock',
            description: 'قفل الروم'
        },
        {
            name: 'unlock',
            description: 'فتح الروم'
        },
        {
            name: 'mute',
            description: 'كتم عضو',
            options: [{
                name: 'عضو',
                type: 6,
                description: 'اختر العضو',
                required: true
            }]
        },
        {
            name: 'unmute',
            description: 'فك الكتم عن عضو',
            options: [{
                name: 'عضو',
                type: 6,
                description: 'اختر العضو',
                required: true
            }]
        },
        {
            name: 'slowmode',
            description: 'تفعيل الوضع البطيء',
            options: [{
                name: 'ثواني',
                type: 4,
                description: 'عدد الثواني (0-21600)',
                required: true
            }]
        },
        {
            name: 'addrole',
            description: 'اعطاء رتبة لعضو',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'رتبة',
                    type: 8,
                    description: 'اختر الرتبة',
                    required: true
                }
            ]
        },
        {
            name: 'removerole',
            description: 'سحب رتبة من عضو',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'رتبة',
                    type: 8,
                    description: 'اختر الرتبة',
                    required: true
                }
            ]
        },
        {
            name: 'nick',
            description: 'تغيير اسم عضو',
            options: [
                {
                    name: 'عضو',
                    type: 6,
                    description: 'اختر العضو',
                    required: true
                },
                {
                    name: 'اسم',
                    type: 3,
                    description: 'الاسم الجديد',
                    required: true
                }
            ]
        }
    ];

    client.application.commands.set(commands);
});

// دالة للانضمام للروم الصوتي
function joinVoiceChannelAuto() {
    try {
        const channel = client.channels.cache.get(VOICE_CHANNEL_ID);
        
        if (!channel) {
            console.log('الروم الصوتي مو موجود');
            return;
        }

        const connection = joinVoiceChannel({
            channelId: channel.id,
            guildId: channel.guild.id,
            adapterCreator: channel.guild.voiceAdapterCreator,
            selfDeaf: false,
            selfMute: true
        });

        console.log(`تم الانضمام للروم الصوتي: ${channel.name}`);

        connection.on('error', error => {
            console.error('خطأ في الاتصال:', error);
            setTimeout(joinVoiceChannelAuto, 5000);
        });

    } catch (error) {
        console.error('خطأ في الانضمام للروم:', error);
        setTimeout(joinVoiceChannelAuto, 5000);
    }
}

// مراقبة التغييرات في الروم الصوتي
client.on('voiceStateUpdate', (oldState, newState) => {
    // إذا البوت انطرد أو طلع من الروم
    if (oldState.member.id === client.user.id && !newState.channelId) {
        console.log('البوت طلع من الروم، رجوع بعد 3 ثواني...');
        setTimeout(joinVoiceChannelAuto, 3000);
    }
    
    // إذا البوت انتقل لروم ثاني
    if (oldState.member.id === client.user.id && newState.channelId && newState.channelId !== VOICE_CHANNEL_ID) {
        console.log('البوت انتقل لروم ثاني، رجوع للروم الأصلي...');
        setTimeout(joinVoiceChannelAuto, 2000);
    }
});

client.on('interactionCreate', async interaction => {
    if (interaction.isCommand()) {
        const { commandName, options, member, guild, channel } = interaction;

        if (commandName === 'help') {
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**قائمة المساعدة**')
                .setDescription('**اختر القسم اللي تبيه من القائمة تحت**');

            const menu = new StringSelectMenuBuilder()
                .setCustomId('help_menu')
                .setPlaceholder('اختر قسم')
                .addOptions([
                    {
                        label: 'الاوامر العامة',
                        value: 'general',
                        description: 'اوامر عامة للجميع'
                    },
                    {
                        label: 'الاوامر الادارية',
                        value: 'admin',
                        description: 'اوامر خاصة بالادارة'
                    }
                ]);

            const row = new ActionRowBuilder().addComponents(menu);
            await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
        }

        else if (commandName === 'user') {
            const target = options.getUser('عضو') || interaction.user;
            const targetMember = await guild.members.fetch(target.id);
            
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**معلومات العضو**')
                .setThumbnail(target.displayAvatarURL())
                .addFields(
                    { name: '**الاسم**', value: `**${target.username}**`, inline: true },
                    { name: '**الايدي**', value: `**${target.id}**`, inline: true },
                    { name: '**انضم للديسكورد**', value: `**<t:${parseInt(target.createdTimestamp / 1000)}:R>**`, inline: true },
                    { name: '**انضم للسيرفر**', value: `**<t:${parseInt(targetMember.joinedTimestamp / 1000)}:R>**`, inline: true },
                    { name: '**الرتب**', value: `**${targetMember.roles.cache.size - 1}**`, inline: true }
                );

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'server') {
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**معلومات السيرفر**')
                .setThumbnail(guild.iconURL())
                .addFields(
                    { name: '**اسم السيرفر**', value: `**${guild.name}**`, inline: true },
                    { name: '**الاعضاء**', value: `**${guild.memberCount}**`, inline: true },
                    { name: '**تاريخ الانشاء**', value: `**<t:${parseInt(guild.createdTimestamp / 1000)}:R>**`, inline: true },
                    { name: '**المالك**', value: `**<@${guild.ownerId}>**`, inline: true },
                    { name: '**عدد الرتب**', value: `**${guild.roles.cache.size}**`, inline: true },
                    { name: '**عدد الرومات**', value: `**${guild.channels.cache.size}**`, inline: true }
                );

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'avatar') {
            const target = options.getUser('عضو') || interaction.user;
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle(`**صورة ${target.username}**`)
                .setImage(target.displayAvatarURL({ size: 1024 }));

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'banner') {
            const banner = guild.bannerURL({ size: 1024 });
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**بانر السيرفر**');

            if (banner) {
                embed.setImage(banner);
            } else {
                embed.setDescription('**السيرفر ما عنده بانر**');
            }

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'icon') {
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**ايقونة السيرفر**')
                .setImage(guild.iconURL({ size: 1024 }));

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'members') {
            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**احصائيات الاعضاء**')
                .addFields(
                    { name: '**اجمالي الاعضاء**', value: `**${guild.memberCount}**`, inline: true },
                    { name: '**البشر**', value: `**${guild.members.cache.filter(m => !m.user.bot).size}**`, inline: true },
                    { name: '**البوتات**', value: `**${guild.members.cache.filter(m => m.user.bot).size}**`, inline: true }
                );

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'roles') {
            const roles = guild.roles.cache
                .filter(r => r.id !== guild.id)
                .sort((a, b) => b.position - a.position)
                .map(r => `**${r}**`)
                .slice(0, 20);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle('**رتب السيرفر**')
                .setDescription(roles.join('\n') || '**ما في رتب**');

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'timeout') {
            if (!member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const duration = options.getInteger('مدة');
            const reason = options.getString('سبب') || 'ما في سبب';

            await target.timeout(duration * 60 * 1000, reason);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم عزل ${target} لمدة ${duration} دقيقة**\n**السبب:** ${reason}`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'warn') {
            if (!member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const reason = options.getString('سبب');

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم تحذير ${target}**\n**السبب:** ${reason}`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'ban') {
            if (!member.permissions.has(PermissionFlagsBits.BanMembers)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const reason = options.getString('سبب') || 'ما في سبب';

            await target.ban({ reason });

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم حظر ${target.user.username}**\n**السبب:** ${reason}`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'kick') {
            if (!member.permissions.has(PermissionFlagsBits.KickMembers)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const reason = options.getString('سبب') || 'ما في سبب';

            await target.kick(reason);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم طرد ${target.user.username}**\n**السبب:** ${reason}`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'clear') {
            if (!member.permissions.has(PermissionFlagsBits.ManageMessages)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const amount = options.getInteger('عدد');

            if (amount < 1 || amount > 100) {
                return interaction.reply({ content: '**الرقم لازم يكون بين 1 و 100**', ephemeral: true });
            }

            await channel.bulkDelete(amount, true);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم مسح ${amount} رسالة**`);

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        else if (commandName === 'unban') {
            if (!member.permissions.has(PermissionFlagsBits.BanMembers)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const userId = options.getString('ايدي');

            try {
                await guild.members.unban(userId);

                const embed = new EmbedBuilder()
                    .setColor('#FFFFFF')
                    .setDescription(`**تم فك الحظر عن <@${userId}>**`);

                await interaction.reply({ embeds: [embed] });
            } catch {
                await interaction.reply({ content: '**ما لقيت العضو او ما هو محظور**', ephemeral: true });
            }
        }

        else if (commandName === 'lock') {
            if (!member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            await channel.permissionOverwrites.edit(guild.id, { SendMessages: false });

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription('**تم قفل الروم**');

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'unlock') {
            if (!member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            await channel.permissionOverwrites.edit(guild.id, { SendMessages: null });

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription('**تم فتح الروم**');

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'slowmode') {
            if (!member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const seconds = options.getInteger('ثواني');

            await channel.setRateLimitPerUser(seconds);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم تفعيل الوضع البطيء ${seconds} ثانية**`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'addrole') {
            if (!member.permissions.has(PermissionFlagsBits.ManageRoles)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const role = options.getRole('رتبة');

            await target.roles.add(role);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم اعطاء ${target} رتبة ${role}**`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'removerole') {
            if (!member.permissions.has(PermissionFlagsBits.ManageRoles)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const role = options.getRole('رتبة');

            await target.roles.remove(role);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم سحب رتبة ${role} من ${target}**`);

            await interaction.reply({ embeds: [embed] });
        }

        else if (commandName === 'nick') {
            if (!member.permissions.has(PermissionFlagsBits.ManageNicknames)) {
                return interaction.reply({ content: '**ما عندك صلاحية**', ephemeral: true });
            }

            const target = options.getMember('عضو');
            const nickname = options.getString('اسم');

            await target.setNickname(nickname);

            const embed = new EmbedBuilder()
                .setColor('#FFFFFF')
                .setDescription(`**تم تغيير اسم ${target} الى ${nickname}**`);

            await interaction.reply({ embeds: [embed] });
        }
    }

    else if (interaction.isStringSelectMenu()) {
        if (interaction.customId === 'help_menu') {
            const value = interaction.values[0];

            if (value === 'general') {
                const embed = new EmbedBuilder()
                    .setColor('#FFFFFF')
                    .setTitle('**الاوامر العامة**')
                    .setDescription(
                        '**`/user` - معلومات عن عضو**\n' +
                        '**`/server` - معلومات السيرفر**\n' +
                        '**`/avatar` - صورة عضو**\n' +
                        '**`/banner` - بانر السيرفر**\n' +
                        '**`/icon` - ايقونة السيرفر**\n' +
                        '**`/members` - عدد الاعضاء**\n' +
                        '**`/roles` - رتب السيرفر**'
                    );

                await interaction.update({ embeds: [embed], components: [] });
            }

            else if (value === 'admin') {
                if (!interaction.member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
                    return interaction.reply({ content: '**ما عندك صلاحية تشوف الاوامر الادارية**', ephemeral: true });
                }

                const embed = new EmbedBuilder()
                    .setColor('#FFFFFF')
                    .setTitle('**الاوامر الادارية**')
                    .setDescription(
                        '**`/timeout` - عزل عضو مؤقتاً**\n' +
                        '**`/warn` - تحذير عضو**\n' +
                        '**`/ban` - حظر عضو**\n' +
                        '**`/kick` - طرد عضو**\n' +
                        '**`/clear` - مسح رسائل**\n' +
                        '**`/unban` - فك الحظر**\n' +
                        '**`/lock` - قفل الروم**\n' +
                        '**`/unlock` - فتح الروم**\n' +
                        '**`/mute` - كتم عضو**\n' +
                        '**`/unmute` - فك الكتم**\n' +
                        '**`/slowmode` - الوضع البطيء**\n' +
                        '**`/addrole` - اعطاء رتبة**\n' +
                        '**`/removerole` - سحب رتبة**\n' +
                        '**`/nick` - تغيير اسم عضو**'
                    );

                await interaction.update({ embeds: [embed], components: [] });
            }
        }
    }
});

client.login(process.env.TOKEN);