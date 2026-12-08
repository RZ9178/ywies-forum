// ============================================
// 中英切换：只翻译界面，不翻译帖子/评论正文
// ============================================
(function () {
    var DICT = {
        pageTitle: { zh: 'YWIES 论坛', en: 'YWIES Forum' },
        loginPageTitle: { zh: '登录 - YWIES 论坛', en: 'Log in - YWIES Forum' },
        registerPageTitle: { zh: '注册 - YWIES 论坛', en: 'Sign up - YWIES Forum' },
        appName: { zh: 'YWIES 论坛', en: 'YWIES Forum' },
        searchPlaceholder: { zh: '搜索帖子...', en: 'Search posts...' },
        notificationsTitle: { zh: '通知', en: 'Notifications' },
        notificationsCenter: { zh: '通知中心', en: 'Notifications' },
        messagesTitle: { zh: '消息', en: 'Messages' },
        myProfile: { zh: '我的', en: 'My profile' },
        newPost: { zh: '发布', en: 'Publish' },
        login: { zh: '登录', en: 'Log in' },
        register: { zh: '注册', en: 'Sign up' },
        admin: { zh: '后台', en: 'Admin' },
        logout: { zh: '退出', en: 'Log out' },
        languageToggle: { zh: '切换语言', en: 'Switch language' },

        tabLatest: { zh: '最新', en: 'Latest' },
        tabHot: { zh: '热门', en: 'Hot' },
        tabUnread: { zh: '未看', en: 'Unread' },
        tabFollowed: { zh: '关注', en: 'Following' },
        tabBookmarked: { zh: '收藏', en: 'Saved' },
        boardAll: { zh: '全部', en: 'All' },
        boardGeneral: { zh: '灌水', en: 'Chat' },
        boardStudy: { zh: '学习', en: 'Study' },
        boardMusic: { zh: '音乐', en: 'Music' },
        boardPoll: { zh: '投票', en: 'Poll' },
        boardShare: { zh: '分享', en: 'Share' },
        publishIntro: { zh: '选择你要发布什么作品', en: 'What would you like to publish?' },
        publishGeneralDesc: { zh: '随便聊聊，校园日常', en: 'Casual campus chat' },
        publishStudyDesc: { zh: '笔记、错题、资源、求助', en: 'Notes, mistakes, resources, help' },
        publishMusicDesc: { zh: '分享一首歌', en: 'Share a song' },
        publishPollDesc: { zh: '让大家选一选', en: 'Ask the community' },
        publishShareDesc: { zh: '代码、小游戏、教程、其他', en: 'Code, games, tutorials, other' },
        publishBack: { zh: '重新选择', en: 'Choose again' },
        publishSubmit: { zh: '发布', en: 'Publish' },
        publishMarkdownHint: { zh: '支持 Markdown：标题、加粗、列表、引用、代码块、图片链接。', en: 'Markdown is supported: headings, bold, lists, quotes, code blocks, images.' },
        mdHint: { zh: '支持 Markdown：标题、加粗、列表、引用、代码块、图片链接', en: 'Markdown: headings, bold, lists, quotes, code, images' },
        mdPreview: { zh: '预览', en: 'Preview' },
        mdEdit: { zh: '编辑', en: 'Edit' },
        mdPreviewEmpty: { zh: '预览会显示在这里', en: 'Preview appears here' },
        previewFailed: { zh: '预览失败', en: 'Preview failed' },
        musicArtistLabel: { zh: '歌手', en: 'Artist' },
        musicArtistPlaceholder: { zh: '歌手名', en: 'Artist name' },
        musicUrlLabel: { zh: '音乐外链', en: 'Music link' },
        musicUrlPlaceholder: { zh: 'https://...', en: 'https://...' },
        musicHint: { zh: '只保存外部链接，不上传音频文件', en: 'Only an external link is saved; no audio upload.' },
        musicTitleLabel: { zh: '歌曲名', en: 'Song title' },
        musicContentLabel: { zh: '推荐语（可选）', en: 'Recommendation (optional)' },
        musicContentPlaceholder: { zh: '为什么推荐这首歌？', en: 'Why do you recommend it?' },
        musicOpenLink: { zh: '打开音乐外链', en: 'Open music link' },
        noteTitleLabel: { zh: '标题', en: 'Title' },
        noteContentLabel: { zh: '正文（Markdown）', en: 'Body (Markdown)' },
        noteContentPlaceholder: { zh: '用 Markdown 写笔记...', en: 'Write your note in Markdown...' },
        musicLinkFailed: { zh: '请填写合法的 http(s) 音乐外链', en: 'Please enter a valid http(s) music link' },
        musicArtistRequired: { zh: '请填写歌手', en: 'Please enter the artist' },
        codeCopy: { zh: '复制', en: 'Copy' },
        codeCopied: { zh: '已复制', en: 'Copied' },
        publishMusicHint: { zh: '音乐外链分享将在下一版上线，本版可以先发布普通帖子。', en: 'Music link sharing is coming next; use a normal post for now.' },
        pollQuestionLabel: { zh: '投票问题', en: 'Poll question' },
        pollDescriptionLabel: { zh: '补充说明（可选）', en: 'Description (optional)' },
        pollQuestionPlaceholder: { zh: '你想让大家投票什么？', en: 'What should people vote on?' },
        pollDescriptionPlaceholder: { zh: '补充说明，可不填', en: 'Optional details' },
        pollOptionsLabel: { zh: '投票选项', en: 'Options' },
        pollAddOption: { zh: '添加选项', en: 'Add option' },
        pollOptionsHint: { zh: '2–6 个选项，一人一票', en: '2–6 options, one vote per person' },
        pollOptionPlaceholder: { zh: '选项 {n}', en: 'Option {n}' },
        pollMinOptions: { zh: '投票至少需要两个选项', en: 'A poll needs at least two options' },
        pollMaxOptions: { zh: '投票最多六个选项', en: 'A poll can have at most six options' },
        pollTotalVotes: { zh: '{n} 人已投', en: '{n} votes' },
        pollVoted: { zh: '已投票', en: 'Voted' },
        pollVoteLogin: { zh: '登录后才能投票', en: 'Please log in to vote' },
        pollVoteFailed: { zh: '投票失败', en: 'Vote failed' },
        pollClosed: { zh: '投票已结束', en: 'Poll closed' },
        bookmarkLogin: { zh: '登录后才能收藏', en: 'Please log in to save' },
        bookmarkFailed: { zh: '收藏失败', en: 'Failed to save' },
        profileBookmarks: { zh: '收藏', en: 'Saved' },
        profilePrivacyTitle: { zh: '主页展示', en: 'Profile visibility' },
        profileLikesPublic: { zh: '公开我点赞的帖子', en: 'Show posts I liked' },
        profileBookmarksPublic: { zh: '公开我收藏的帖子', en: 'Show posts I saved' },
        profileFollowingPublic: { zh: '公开我的关注列表', en: 'Show who I follow' },
        profileFollowersPublic: { zh: '公开我的粉丝列表', en: 'Show my followers' },
        profilePrivacyHint: { zh: '不公开时只有自己能看到；点赞、收藏、关注和粉丝会显示在个人主页', en: 'When private, only you can see them. Likes, saved posts, following and followers appear on your profile.' },
        profilePrivateHint: { zh: '仅自己可见', en: 'Only visible to you' },
        profileListPrivate: { zh: '未公开', en: 'Private' },
        identityRequestBtn: { zh: '修改身份', en: 'Edit identity' },
        identityRequestTitle: { zh: '申请修改身份信息', en: 'Request identity change' },
        identityNonSchoolWarning: { zh: '非学校邮箱需要管理员联系确认身份，确认前不能发帖或评论。', en: 'A non-school email requires admin verification before you can post or comment.' },
        identityRequestHint: { zh: '提交后由管理员审核，通过后才会更新你的身份信息。', en: 'An admin will review this request before your identity is updated.' },
        identitySubmit: { zh: '提交申请', en: 'Submit request' },
        identityPending: { zh: '申请已提交，等待管理员审核', en: 'Request submitted; waiting for admin review' },
        identityRejected: { zh: '申请未通过', en: 'Request rejected' },
        identityApproved: { zh: '申请已通过', en: 'Request approved' },
        identityFailed: { zh: '提交申请失败', en: 'Failed to submit request' },
        identityFillRequired: { zh: '请填写邮箱和班级', en: 'Please fill in email and class' },
        identityCannotPost: { zh: '账号身份等待管理员确认，暂时不能发帖或评论', en: 'Your identity is awaiting admin approval; posting and commenting are disabled.' },
        profileEmptyLikes: { zh: '还没有点赞过帖子', en: 'No liked posts yet' },
        profileEmptyBookmarks: { zh: '还没有收藏帖子', en: 'No saved posts yet' },
        profileLikesHidden: { zh: '该用户没有公开点赞', en: 'This user keeps likes private' },
        profileBookmarksHidden: { zh: '该用户没有公开收藏', en: 'This user keeps saved posts private' },
        tabAll: { zh: '全部', en: 'All' },
        all: { zh: '全部', en: 'All' },

        listTitle: { zh: '标题', en: 'Title' },
        listAuthor: { zh: '作者', en: 'Author' },
        listReplies: { zh: '回复', en: 'Replies' },
        listViews: { zh: '浏览', en: 'Views' },
        listTime: { zh: '最后回复', en: 'Last reply' },

        emptyPosts: { zh: '这里还没有帖子，点右上角「发帖」发第一条吧', en: 'No posts yet. Click “New Post” in the top right to start.' },
        emptyFiltered: { zh: '没有找到符合条件的帖子', en: 'No posts match your filters.' },
        loadingPosts: { zh: '帖子加载中...', en: 'Loading posts...' },
        loadFailedRetry: { zh: '帖子加载失败，点这里重试', en: 'Failed to load posts. Click to retry.' },
        anonymous: { zh: '匿名', en: 'Anonymous' },
        untitled: { zh: '无标题', en: 'Untitled' },
        tooltipLike: { zh: '点赞', en: 'Likes' },
        tooltipViews: { zh: '浏览', en: 'Views' },
        tooltipReplies: { zh: '回复', en: 'Replies' },
        tooltipUnread: { zh: '未读', en: 'Unread' },
        profileView: { zh: '查看我的主页', en: 'View my profile' },

        notifLogin: { zh: '请先登录再查看通知', en: 'Please log in to view notifications.' },
        notifLoading: { zh: '加载中...', en: 'Loading...' },
        notifFailed: { zh: '通知加载失败', en: 'Failed to load notifications.' },
        notifEmpty: { zh: '暂无通知', en: 'No notifications yet.' },

        profileTitle: { zh: '用户主页', en: 'Profile' },
        profileLoading: { zh: '加载中...', en: 'Loading...' },
        profileFailed: { zh: '用户主页加载失败', en: 'Failed to load profile.' },
        profileAdmin: { zh: '管理员', en: 'Admin' },
        profileMessage: { zh: '私信', en: 'Message' },
        profilePostsJoined: { zh: '{n} 帖 · 加入于 {date}', en: '{n} posts · Joined {date}' },
        profileNoPosts: { zh: '还没有发过帖子', en: 'No posts yet.' },
        profileRecent: { zh: '最近发帖', en: 'Recent posts' },
        profileUnknown: { zh: '未知用户', en: 'Unknown user' },
        profileWorks: { zh: '作品', en: 'Works' },
        profileComments: { zh: '评论', en: 'Comments' },
        profileLikes: { zh: '点赞', en: 'Likes' },
        profileFollowing: { zh: '关注', en: 'Following' },
        profileFollowers: { zh: '粉丝', en: 'Followers' },
        profileEdit: { zh: '修改资料', en: 'Edit profile' },
        profileChangeBanner: { zh: '更换背景', en: 'Change background' },
        profileChangeAvatar: { zh: '更换头像', en: 'Change avatar' },
        profileRemove: { zh: '移除', en: 'Remove' },
        profileNickname: { zh: '昵称', en: 'Nickname' },
        profileBioLabel: { zh: '简介', en: 'Bio' },
        profileBioPlaceholder: { zh: '介绍一下自己...', en: 'Tell people about yourself...' },
        profileRenameHint: { zh: '修改昵称会同步更新登录名和历史帖子/评论署名', en: 'Changing your nickname also changes your login name and past post/comment names.' },
        profileSave: { zh: '保存', en: 'Save' },
        profileFollow: { zh: '关注', en: 'Follow' },
        profileFollowingBtn: { zh: '已关注', en: 'Following' },
        profileNoBio: { zh: '这个人很懒，还没有写简介', en: 'No bio yet.' },
        profileNoWorks: { zh: '还没有作品', en: 'No works yet.' },
        profileBack: { zh: '返回', en: 'Back' },
        profileUploading: { zh: '上传中...', en: 'Uploading...' },
        profileUploadFailed: { zh: '图片上传失败', en: 'Image upload failed.' },
        profileSaveFailed: { zh: '保存失败', en: 'Failed to save.' },
        profileFollowFailed: { zh: '关注失败', en: 'Failed to follow.' },
        profileLoginToFollow: { zh: '请先登录再关注', en: 'Please log in to follow.' },
        profileNoFollowing: { zh: '还没有关注任何人', en: 'Not following anyone yet.' },
        profileNoFollowers: { zh: '还没有粉丝', en: 'No followers yet.' },
        profileConnectionsFailed: { zh: '列表加载失败', en: 'Failed to load the list.' },

        msgLoading: { zh: '加载中...', en: 'Loading...' },
        msgFailed: { zh: '私信加载失败', en: 'Failed to load messages.' },
        msgEmpty: { zh: '还没有私信。点开别人的主页，发第一条吧。', en: 'No messages yet. Open someone’s profile and say hi.' },
        msgWith: { zh: '与 {name} 的私信', en: 'Messages with {name}' },
        msgBack: { zh: '‹ 返回私信列表', en: '‹ Back to messages' },
        msgThreadEmpty: { zh: '还没有消息，打个招呼吧。', en: 'No messages yet. Say hi!' },
        msgPlaceholder: { zh: '输入私信...', en: 'Type a message...' },
        send: { zh: '发送', en: 'Send' },

        postModalTitle: { zh: '发布作品', en: 'Publish' },
        postAuthorLabel: { zh: '发布身份', en: 'Posting as' },
        postAuthorTitle: { zh: '以当前登录账号发布', en: 'Posting with your account' },
        generalTitleLabel: { zh: '标题（最多 50 字）', en: 'Title (max 50 chars)' },
        generalContentLabel: { zh: '正文（最多 2000 字）', en: 'Body (max 2000 chars)' },
        generalTitleOver: { zh: '灌水帖标题最多 50 个字符', en: 'Chat post title is limited to 50 characters' },
        generalContentOver: { zh: '灌水帖正文最多 2000 个字符', en: 'Chat post body is limited to 2000 characters' },
        postTitleLabel: { zh: '标题', en: 'Title' },
        postTitlePlaceholder: { zh: '给帖子起个标题...', en: 'Give your post a title...' },
        postContentLabel: { zh: '正文', en: 'Content' },
        postContentPlaceholder: { zh: '想说点什么...', en: 'What’s on your mind...' },
        postImageLabel: { zh: '图片（可选，单张 ≤10MB）', en: 'Images (optional, max 10MB each)' },
        postImageLabelLevel: { zh: '图片（可选，Lv.{level} 最多 {n} 张，单张 ≤10MB）', en: 'Images (optional, Lv.{level} up to {n}, max 10MB each)' },
        postUploadPlaceholder: { zh: '点击或拖拽上传图片（GIF/WebP 动图保留动画）', en: 'Click or drag images (animated GIF/WebP preserved)' },
        postImageNotConfigured: { zh: '图片上传暂未配置，可先发纯文字', en: 'Image upload isn’t configured. You can post text only.' },
        postTagsLabel: { zh: '标签', en: 'Tags' },
        postNewTagPlaceholder: { zh: '输入新标签，回车添加', en: 'Type a new tag and press Enter' },
        postNoTags: { zh: '暂无标签，在下方输入框输入新标签', en: 'No tags yet. Add one below.' },
        postSubmit: { zh: '发布', en: 'Publish' },
        postPublishing: { zh: '发布中...', en: 'Publishing...' },

        detailClose: { zh: '关闭', en: 'Close' },
        comments: { zh: '评论', en: 'Comments' },
        sortEarliest: { zh: '最早', en: 'Earliest' },
        sortLatest: { zh: '最新', en: 'Latest' },
        replying: { zh: '正在回复', en: 'Replying to' },
        cancel: { zh: '取消', en: 'Cancel' },
        commentAsTitle: { zh: '以当前登录账号评论', en: 'Commenting with your account' },
        commentPlaceholder: { zh: '说点什么...', en: 'Say something...' },
        like: { zh: '点赞', en: 'Like' },
        coin: { zh: '硬币', en: 'Coin' },
        bookmark: { zh: '收藏', en: 'Save' },
        more: { zh: '更多', en: 'More' },
        delete: { zh: '删除', en: 'Delete' },
        report: { zh: '举报', en: 'Report' },
        prevImage: { zh: '上一张', en: 'Previous' },
        nextImage: { zh: '下一张', en: 'Next' },
        downloadImage: { zh: '下载图片', en: 'Download image' },
        imageAlt: { zh: '帖子图片', en: 'Post image' },
        remove: { zh: '移除', en: 'Remove' },
        imageNumber: { zh: '第 {n} 张', en: 'Image {n}' },

        commentsEmpty: { zh: '还没有评论，来说点什么吧', en: 'No comments yet. Be the first!' },
        op: { zh: '楼主', en: 'OP' },
        reply: { zh: '回复', en: 'Reply' },
        deleteShort: { zh: '删', en: 'Del' },
        replyTo: { zh: '回复 @{name}', en: 'Reply to @{name}' },
        showMoreReplies: { zh: '展开其余 {n} 条回复', en: 'Show {n} more replies' },
        collapseReplies: { zh: '收起回复', en: 'Hide replies' },
        deleteCommentConfirm: { zh: '删除这条评论？', en: 'Delete this comment?' },
        deleteCommentRepliesConfirm: { zh: '删除这条评论？其下 {n} 条回复也会一起删除', en: 'Delete this comment and its {n} replies?' },
        reportSoon: { zh: '举报功能还在开发中，之后开放', en: 'Reporting is coming soon.' },
        messageRecall: { zh: '撤回', en: 'Recall' },
        messageYouRecalled: { zh: '你撤回了一条消息', en: 'You recalled a message' },
        messagePeerRecalled: { zh: '对方撤回了一条消息', en: 'The other person recalled a message' },
        messageRecallFailed: { zh: '撤回失败', en: 'Failed to recall' },
        messageDeleteFailed: { zh: '删除失败', en: 'Failed to delete' },
        translatePost: { zh: '翻译帖子', en: 'Translate post' },
        translateComment: { zh: '翻译', en: 'Translate' },
        showCommentOriginal: { zh: '显示原文', en: 'Show original' },
        showOriginal: { zh: '显示原文', en: 'Show original' },
        translating: { zh: '翻译中...', en: 'Translating...' },
        translatedToEnglish: { zh: '已翻译为英文', en: 'Translated to English' },
        translatedToChinese: { zh: '已翻译为中文', en: 'Translated to Chinese' },
        translationFailed: { zh: '翻译失败', en: 'Translation failed' },
        commentPinned: { zh: '置顶', en: 'Pinned' },
        pinComment: { zh: '置顶', en: 'Pin' },
        unpinComment: { zh: '取消置顶', en: 'Unpin' },
        pinCommentFailed: { zh: '置顶失败', en: 'Failed to pin' },
        deletePostConfirm: { zh: '确定删除这条帖子？', en: 'Delete this post?' },

        loginToLike: { zh: '请先登录再点赞', en: 'Please log in to like posts.' },
        loginToCoin: { zh: '请先登录再投硬币', en: 'Please log in to give coins.' },
        loginToPost: { zh: '请先登录再发帖', en: 'Please log in to post.' },
        loginToComment: { zh: '请先登录再评论', en: 'Please log in to comment.' },
        loginToReply: { zh: '请先登录再回复', en: 'Please log in to reply.' },
        loginToNotifs: { zh: '请先登录再查看通知', en: 'Please log in to view notifications.' },
        loginToMessages: { zh: '请先登录再查看私信', en: 'Please log in to view messages.' },
        coinModalTitle: { zh: '投币', en: 'Give coins' },
        coinChoose: { zh: '选择投币数量', en: 'Choose how many coins' },
        coinOne: { zh: '1 币', en: '1 coin' },
        coinTwo: { zh: '2 币', en: '2 coins' },
        coinOwn: { zh: '不能给自己的帖子投币', en: 'You can’t coin your own post.' },
        coinBalanceTitle: { zh: '硬币余额', en: 'Coin balance' },
        coinNotEnough: { zh: '硬币不足', en: 'Not enough coins.' },
        coinTitle: { zh: '硬币', en: 'Coin' },
        coinedTitle: { zh: '已投币', en: 'Coined' },
        likeFailed: { zh: '点赞失败', en: 'Failed to like.' },
        coinFailed: { zh: '投币失败', en: 'Failed to give coin.' },
        tripleDone: { zh: '三连成功：点赞、投币、收藏', en: 'Triple done: liked, coined, saved' },
        tripleOwnDone: { zh: '已点赞并收藏（自己的帖子不能投币）', en: 'Liked and saved (you cannot coin your own post)' },
        tripleAlready: { zh: '这篇帖子已经三连过了', en: 'You already completed the triple' },
        triplePartial: { zh: '部分操作失败，请稍后再试', en: 'Some actions failed; please try again' },
        commentFailed: { zh: '评论失败', en: 'Failed to comment.' },
        deleteFailed: { zh: '删除失败', en: 'Failed to delete.' },
        sendFailed: { zh: '发送失败', en: 'Failed to send.' },
        enterTitle: { zh: '请输入标题', en: 'Please enter a title.' },
        enterContent: { zh: '请输入内容', en: 'Please enter some content.' },
        uploadPending: { zh: '图片还在上传，请稍候', en: 'Images are still uploading. Please wait.' },
        maxImages: { zh: '最多上传 {n} 张图片', en: 'You can upload up to {n} images.' },
        maxImagesIgnored: { zh: '最多上传 {n} 张，已忽略多出的 {extra} 张', en: 'Up to {n} images; ignored {extra} extra.' },
        imageOnly: { zh: '请上传图片文件', en: 'Please upload image files.' },
        imageTooLarge: { zh: '图片不能超过 10MB：{name}', en: 'Images must be under 10MB: {name}' },
        commentImageLimit: { zh: '评论最多 3 张图片', en: 'Comments can have up to 3 images' },
        uploadFailed: { zh: '图片上传失败：{error}', en: 'Image upload failed: {error}' },
        publishFailed: { zh: '发布失败：{error}', en: 'Failed to publish: {error}' },
        uploadProcessing: { zh: '正在处理第 {i} / {n} 张...', en: 'Processing {i} / {n}...' },
        uploadUploading: { zh: '正在上传第 {i} / {n} 张...', en: 'Uploading {i} / {n}...' },
        uploadedCount: { zh: '已上传 {i} / {n} 张', en: 'Uploaded {i} / {n}' },
        fillBoth: { zh: '请填昵称和密码', en: 'Please enter your nickname and password.' },
        loginFailed: { zh: '登录失败', en: 'Log in failed.' },
        registerFailed: { zh: '注册失败', en: 'Sign up failed.' },

        timeJustNow: { zh: '刚刚', en: 'Just now' },
        timeMinutes: { zh: '{n} 分钟前', en: '{n} min ago' },
        timeHours: { zh: '{n} 小时前', en: '{n} hr ago' },
        timeYesterday: { zh: '昨天', en: 'Yesterday' },
        timeDays: { zh: '{n} 天前', en: '{n} days ago' },

        chatTitle: { zh: '耀耀', en: 'Yao Yao' },
        chatWelcome: { zh: '你好！我是耀耀，有什么可以帮你的？', en: 'Hi! I’m Yao Yao. How can I help?' },
        chatPlaceholder: { zh: '输入消息...', en: 'Type a message...' },
        chatSend: { zh: '发送', en: 'Send' },
        chatOpen: { zh: '和耀耀聊天', en: 'Chat with Yao Yao' },
        chatSoon: { zh: '（AI回复即将接入，等后端组做好接口就能用了）', en: '(AI replies are coming soon — we’re still wiring up the backend.)' },
        refreshTitle: { zh: '刷新帖子', en: 'Refresh posts' },
        backTop: { zh: '回到顶部', en: 'Back to top' },

        authLoginTitle: { zh: '登录', en: 'Log in' },
        loginNameLabel: { zh: '昵称或邮箱', en: 'Nickname or email' },
        loginNamePlaceholder: { zh: '昵称或邮箱', en: 'Nickname or email' },
        authRegisterTitle: { zh: '注册新账号', en: 'Create an account' },
        regStepOne: { zh: '1 / 2 身份信息 · 不会公开', en: '1 / 2 Identity · private' },
        regStepTwo: { zh: '2 / 2 昵称', en: '2 / 2 Nickname' },
        regEmailLabel: { zh: '学校邮箱', en: 'School email' },
        regEmailPlaceholder: { zh: '例如 tom.guo2018@ywies.com', en: 'e.g. tom.guo2018@ywies.com' },
        regCodeLabel: { zh: '邮箱验证码', en: 'Email code' },
        regCodePlaceholder: { zh: '6 位验证码', en: '6-digit code' },
        regSendCode: { zh: '发送验证码', en: 'Send code' },
        regCodeSent: { zh: '验证码已发送，请检查学校邮箱', en: 'Code sent; check your school email.' },
        regSendFailed: { zh: '验证码发送失败', en: 'Failed to send code' },
        regCodeRequired: { zh: '请填写邮箱验证码', en: 'Please enter the email code' },
        regEmailInvalid: { zh: '邮箱格式不对', en: 'Invalid email' },
        regRealNameLabel: { zh: '真实姓名', en: 'Real name' },
        regRealNameRequired: { zh: '非学校邮箱需要填写真实姓名', en: 'Real name is required for a non-school email' },
        regClassNameLabel: { zh: '班级', en: 'Class' },
        regClassNameRequired: { zh: '请填写班级', en: 'Please enter your class' },
        regPasswordLabel: { zh: '密码（至少 6 位）', en: 'Password (at least 6 characters)' },
        regPasswordPlaceholder: { zh: '设置密码', en: 'Set a password' },
        regPasswordShort: { zh: '密码至少 6 位', en: 'Password must be at least 6 characters' },
        regNext: { zh: '下一步', en: 'Next' },
        regBack: { zh: '← 返回修改身份信息', en: '← Back to identity' },
        regNicknameTitle: { zh: '取个昵称', en: 'Choose a nickname' },
        regNicknameLabel: { zh: '昵称', en: 'Nickname' },
        regNicknamePlaceholder: { zh: '给自己起个昵称', en: 'Pick a nickname' },
        regNicknameNote: { zh: '真实姓名、班级和邮箱都不会公开，网站上只显示昵称。', en: 'Your real name, class and email stay private; only your nickname is public.' },
        regNicknameRequired: { zh: '昵称至少 2 个字符', en: 'Nickname must be at least 2 characters' },
        regFinish: { zh: '完成注册', en: 'Create account' },
        regSchoolNameHint: { zh: '已根据学校邮箱自动填写姓名，不能修改', en: 'Name auto-filled from your school email and locked' },
        regNonSchoolWarning: { zh: '非学校邮箱需要管理员联系确认身份，确认前不能发帖或评论。请填写真实姓名和班级。', en: 'A non-school email requires admin verification before posting or commenting. Enter your real name and class.' },
        regPendingReview: { zh: '账号已创建。管理员确认身份前，你可以浏览，但暂时不能发帖或评论。', en: 'Account created. Until an admin verifies you, you can browse but cannot post or comment.' },
        nickname: { zh: '昵称', en: 'Nickname' },
        nicknamePlaceholder: { zh: '你的昵称', en: 'Your nickname' },
        password: { zh: '密码', en: 'Password' },
        passwordPlaceholder: { zh: '密码', en: 'Password' },
        passwordMinLabel: { zh: '密码（至少 6 位）', en: 'Password (at least 6 characters)' },
        loginButton: { zh: '登录', en: 'Log in' },
        registerButton: { zh: '注册', en: 'Sign up' },
        noAccount: { zh: '还没有账号？', en: 'No account yet?' },
        signUpLink: { zh: '注册一个', en: 'Sign up' },
        haveAccount: { zh: '已有账号？', en: 'Already have an account?' },
        loginLink: { zh: '直接登录', en: 'Log in' },
        regNamePlaceholder: { zh: '给自己起个昵称', en: 'Choose a nickname' },
        regPasswordPlaceholder: { zh: '设置密码', en: 'Set a password' }
    };

    var lang = 'zh';
    try { lang = localStorage.getItem('ywies_lang') === 'en' ? 'en' : 'zh'; } catch (e) {}

    function t(key, vars) {
        var entry = DICT[key];
        var text = entry ? (entry[lang] || entry.zh) : key;
        if (vars) {
            Object.keys(vars).forEach(function (k) {
                text = text.split('{' + k + '}').join(String(vars[k]));
            });
        }
        return text;
    }

    function updateToggles() {
        document.querySelectorAll('.js-lang-toggle').forEach(function (btn) {
            btn.textContent = lang === 'zh' ? 'EN' : '中';
            btn.title = t('languageToggle');
            btn.setAttribute('aria-label', t('languageToggle'));
        });
    }

    function apply(root) {
        root = root || document;
        root.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (DICT[key]) el.textContent = t(key);
        });
        root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            if (DICT[key]) el.placeholder = t(key);
        });
        root.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-title');
            if (DICT[key]) el.title = t(key);
        });
        root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria');
            if (DICT[key]) el.setAttribute('aria-label', t(key));
        });
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
        if (document.body) document.body.classList.toggle('lang-en', lang === 'en');
        var headerLang = document.getElementById('langBtn');
        if (headerLang) headerLang.setAttribute('data-lang', lang);
        var pageKey = document.body && document.body.getAttribute('data-page-title');
        document.title = t(pageKey || 'pageTitle');
        updateToggles();
    }

    function setLang(next) {
        lang = next === 'en' ? 'en' : 'zh';
        try { localStorage.setItem('ywies_lang', lang); } catch (e) {}
        apply();
        document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
    }

    function toggle() { setLang(lang === 'zh' ? 'en' : 'zh'); }

    document.querySelectorAll('.js-lang-toggle').forEach(function (btn) {
        btn.addEventListener('click', toggle);
    });
    var headerLang = document.getElementById('langBtn');
    if (headerLang) headerLang.addEventListener('click', toggle);
    apply();
    window.I18n = {
        t: t,
        apply: apply,
        setLang: setLang,
        toggle: toggle,
        get lang() { return lang; },
        dict: DICT
    };
})();
