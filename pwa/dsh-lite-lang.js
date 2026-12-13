// DSH 轻量版界面的**三种语言**（中文 / English / Español）
//
// 为什么单独一个文件、而不是把词条塞进 pwa/i18n.js：
//   · i18n.js 是**全站**共用的（配对页、工作台、codex、go 都用它），
//     而这里这些词条只属于手机轻量版。混在一起会让两边都变难改。
//   · i18n.js 自己的字典是空的，各页自己在文件里 register()（go.html 就是这么做的）。
//     这个文件就是轻量版的"自己那一份"。
//
// 为什么用中文原文当 key（这是 i18n.js 定的规矩，跟着走）：
//   · 没翻到就自动退回中文 —— **页面永远不留空洞**，这比显示 `composer.send` 好得多；
//   · 代码里一眼能看出这句是什么，不用来回查对照表。
//
// 语言怎么选：i18n.js 已经实现好了（设备语言列表里挑第一个支持的、手选过以手选为准），
// 这里只负责"有哪些词"。切换入口在设置菜单里（见 dsh-lite-ui.js 的 installSettingsExtras）。
//
// ★ 这个文件在**代码指纹名单**里（/code-manifest.json）。改完它之后，
//   手机要更新一次才会生效 —— 但现在更新是自动的（见 dsh-lite-update.js）。
'use strict';

(function (global) {
  if (!global.DshI18n || typeof global.DshI18n.register !== 'function') return;

  global.DshI18n.register({
    "无法加载图片，请重试。": {"en":"Could not load the image. Please retry.","es":"No se pudo cargar la imagen. Reinténtalo."},
    "图片格式或大小不受支持。": {"en":"This image format or size is not supported.","es":"El formato o tamaño de esta imagen no es compatible."},
    "图片已过期，请重新打开会话。": {"en":"This preview expired. Reopen the conversation.","es":"La vista previa ha caducado. Vuelve a abrir la conversación."},
    "正在加载图片…": {"en":"Loading image…","es":"Cargando imagen…"},
    "预览已释放，点击重新加载。": {"en":"Preview released to save memory. Tap to reload.","es":"Vista previa liberada para ahorrar memoria. Pulsa para recargar."},
    "正在读取原图…": {"en":"Loading original…","es":"Cargando original…"},
    "图片预览": {"en":"Image preview","es":"Vista previa de imagen"},
    "下载原图": {"en":"Download original","es":"Descargar original"},
    "重试图片": {"en":"Retry image","es":"Reintentar imagen"},
    "查看图片": {"en":"View image","es":"Ver imagen"},
    "图片将在接近屏幕时加载。": {"en":"The preview loads when it approaches the screen.","es":"La vista previa se carga al acercarse a la pantalla."},
    "图片路径无效，无法预览。": {"en":"This image path is invalid and cannot be previewed.","es":"La ruta de la imagen no es válida y no se puede mostrar."},
    "图片预览请求无效。": {"en":"The image preview request is invalid.","es":"La solicitud de vista previa de imagen no es válida."},
    "没有可读取的电脑图片路径。": {"en":"No readable computer image path is available.","es":"No hay una ruta de imagen del ordenador disponible."},
    "图片读取已取消。": {"en":"Image loading was cancelled.","es":"Se canceló la carga de la imagen."},
    "这张图片不在当前项目中，需在电脑端单独授权后才能显示。": {"en":"This image is outside the current project. Approve this exact image on the computer to display it.","es":"La imagen está fuera del proyecto actual. Autoriza esta imagen concreta en el ordenador para mostrarla."},
    "电脑上找不到这张图片，或图片不属于当前对话。": {"en":"The image was not found on the computer or does not belong to this conversation.","es":"No se encontró la imagen en el ordenador o no pertenece a esta conversación."},
    "当前电脑暂不支持小图预览，请选择读取原图。": {"en":"Thumbnail previews are unavailable on this computer. Choose Download original.","es":"Las miniaturas no están disponibles en este ordenador. Elige Descargar original."},
    "图片已更改，请在电脑端重新授权。": {"en":"The image changed. Approve it again on the computer.","es":"La imagen ha cambiado. Vuelve a autorizarla en el ordenador."},
    "该文件不在当前项目目录内，无法从此对话下载。": {"en":"This file is outside the current project and cannot be downloaded from this conversation.","es":"El archivo está fuera del proyecto actual y no se puede descargar desde esta conversación."},
    "对话控制": {"en":"Conversation controls","es":"Controles de conversación"},
    "返回模型列表": {"en":"Back to models","es":"Volver a modelos"},
    "目标已改变，草稿已保留。请重新读取并核对当前目标后再保存。": {"en":"The goal changed. Your draft is preserved. Read it again and review the current goal before saving.","es":"El objetivo ha cambiado. Se conserva tu borrador. Vuelve a leerlo y revisa el objetivo actual antes de guardar."},
    "目标单独保存在当前对话，保存后 DSH 可能立即开始执行；消息草稿会保留。": {"en":"The goal belongs to this conversation. DSH may start it as soon as you save. Your message draft is preserved.","es":"El objetivo pertenece a esta conversación. DSH puede iniciarlo en cuanto lo guardes. Se conserva el borrador del mensaje."},
    "压缩当前对话的上下文；消息草稿会保留。": {"en":"Compact this conversation's context. Your message draft is preserved.","es":"Comprime el contexto de esta conversación. Se conserva el borrador del mensaje."},
    "备用地址与提醒": {"en":"Backup address and reminders","es":"Dirección alternativa y avisos"},
    "已关闭所有自动提醒。请从设置中手动查看备用地址；地址更新也不会自动弹出。": {"en":"All automatic reminders are off. Open Settings to view the backup address; address changes will not open a reminder.","es":"Todos los avisos automáticos están desactivados. Consulta la dirección alternativa en Ajustes; los cambios tampoco abrirán avisos."},
    "每 {n} 次完整进入或刷新后提醒一次；切换对话、重连和返回页面不计数。": {"en":"Remind every {n} full page visits or reloads. Conversation changes, reconnections and returning to the page do not count.","es":"Avisar cada {n} visitas completas o recargas. Cambiar de conversación, reconectar o volver a la página no cuenta."},
    "备用隧道尚未开启，因此目前没有备用地址。请在电脑的桥控制台“备用外网通道”卡片中点击“开启备用通道”，再回到这里重新检查。": {"en":"The backup tunnel is off, so no backup address is available. On the computer, open the bridge console's Backup internet channel card and select Enable backup channel, then check again here.","es":"El túnel alternativo está desactivado y aún no hay dirección. En la consola del ordenador, activa el canal de Internet alternativo y vuelve a comprobar aquí."},
    "请保存另一条已验证入口，以便当前地址失效时恢复连接。自动提醒频率可在下方设置；地址更新会显示在此面板，不会额外打断你。后台或离线无法实时检查，新地址仍需手动准备和验证。": {"en":"Save another verified entrance to recover if this address fails. Set the reminder frequency below. Address changes appear in this panel without extra interruptions. Background or offline pages cannot check live availability; a new address still needs manual preparation and verification.","es":"Guarda otra entrada verificada para recuperar la conexión si falla esta dirección. Ajusta la frecuencia abajo. Los cambios aparecen aquí sin interrupciones adicionales. En segundo plano o sin conexión no se puede comprobar la disponibilidad; una dirección nueva aún requiere preparación y verificación manuales."},
    "查看开启方法": {"en":"How to enable it","es":"Cómo activarlo"},
    "在电脑上打开 Pocket Bridge 控制台，找到“备用外网通道”卡片，点击“开启备用通道”。等待外部连通检查通过后，回到手机点击“重新检查备用地址”，再点击“准备备用入口”。此操作会新增一条公网连接，但不会替你完成手机登录和加密验证。": {"en":"On the computer, open the Pocket Bridge console, find Backup internet channel and select Enable backup channel. Wait for the public connectivity check, then on the phone choose Check backup address again and Prepare backup entrance. This adds a public connection; phone login and encryption verification are still required.","es":"En el ordenador, abre la consola de Pocket Bridge y activa el canal de Internet alternativo. Espera a que se compruebe la conexión pública y, en el móvil, vuelve a comprobar la dirección y prepara la entrada alternativa. Esto añade una conexión pública; aún se requieren el inicio de sesión y la verificación de cifrado del móvil."},
    "备用地址自动提醒": {"en":"Automatic backup reminders","es":"Avisos automáticos de dirección alternativa"},
    "每次完整进入或刷新": {"en":"Every full visit or reload","es":"Cada visita completa o recarga"},
    "每 3 次完整进入或刷新": {"en":"Every 3 full visits or reloads","es":"Cada 3 visitas completas o recargas"},
    "每 5 次完整进入或刷新": {"en":"Every 5 full visits or reloads","es":"Cada 5 visitas completas o recargas"},
    "自定义次数": {"en":"Custom frequency","es":"Frecuencia personalizada"},
    "永不自动提醒": {"en":"Never remind automatically","es":"Nunca avisar automáticamente"},
    "自定义完整进入或刷新次数（1–9999）": {"en":"Full visits or reloads per reminder (1–9999)","es":"Visitas completas o recargas por aviso (1–9999)"},
    "保存提醒设置": {"en":"Save reminder settings","es":"Guardar ajustes de avisos"},
    "请输入 1–9999 的整数。": {"en":"Enter a whole number from 1 to 9999.","es":"Introduce un número entero entre 1 y 9999."},
    "已保存；从下一次完整进入或刷新开始重新计数。": {"en":"Saved. Counting restarts on the next full visit or reload.","es":"Guardado. El recuento comienza de nuevo en la próxima visita completa o recarga."},
    "设置仅在本页生效。浏览器未能持久保存，无法保证下次刷新时的提醒频率。": {"en":"This setting applies only to this page. The browser could not save it persistently, so the frequency may not survive a reload.","es":"El ajuste solo se aplica a esta página. El navegador no pudo guardarlo de forma persistente; la frecuencia puede perderse al recargar."},
    "浏览器无法保存提醒设置或计数。刷新后可能恢复为每次提醒；无法保证跨刷新频率。": {"en":"The browser cannot save reminder settings or counts. A reload may restore reminders on every visit; the frequency cannot be guaranteed across reloads.","es":"El navegador no puede guardar los ajustes ni el recuento. Una recarga puede restaurar los avisos en cada visita; no se garantiza la frecuencia entre recargas."},
    "此设置只保存在本浏览器的当前地址中；不同手机、浏览器和隧道地址分别计数，不会同步。仅完成登录与加密验证后的完整进入或刷新计一次。": {"en":"Stored only in this browser for the current address. Phones, browsers and tunnel addresses count separately and do not sync. A full visit or reload counts once after login and encryption verification.","es":"Se guarda solo en este navegador para la dirección actual. Móviles, navegadores y direcciones de túnel cuentan por separado y no se sincronizan. Cada visita completa o recarga cuenta una vez tras el inicio de sesión y la verificación de cifrado."},
    "对话设置": {"en": "Conversation settings", "es": "Ajustes de conversación"},
    "轨迹 · 返回对话": {"en": "Activity · Back to conversation", "es": "Actividad · Volver a la conversación"},
    "连接已变化。这里只处理旧请求的收件状态，当前草稿不会被清除。请勿重复发送已接收的旧指令。": {"en": "The connection changed. Only the old receipt is being reviewed; your current draft is kept. Do not resend an old instruction that was already received.", "es": "La conexión cambió. Solo se revisa la recepción anterior y se conserva tu borrador. No reenvíes una instrucción anterior ya recibida."},
    "确认旧连接已接收，保留草稿": {"en": "Confirm the old receipt and keep the draft", "es": "Confirmar la recepción anterior y conservar el borrador"},
    "这是新的相同提问，保留草稿": {"en": "This is a new identical question; keep the draft", "es": "Es una nueva pregunta idéntica; conservar el borrador"},
    "关闭后重新检查收件状态": {"en": "Close and check receipt status again", "es": "Cerrar y comprobar de nuevo la recepción"},
    "草稿已保留。请再次按发送核对收件状态；不会自动重发。": {"en": "Your draft is kept. Press Send again to check receipt status; nothing is resent automatically.", "es": "Se conserva tu borrador. Pulsa Enviar otra vez para comprobar la recepción; no se reenvía nada automáticamente."},
    "检查上次发送": {"en": "Check the previous send", "es": "Comprobar el envío anterior"},
    "连接或草稿已变化。请重新发送以检查电脑上的收件状态。": {"en": "The connection or draft changed. Press Send again to check the computer's receipt status.", "es": "La conexión o el borrador han cambiado. Pulsa Enviar otra vez para comprobar la recepción en el ordenador."},
    "电脑保留了上次发送的收件状态。这里不会重发消息。": {"en": "The computer has a receipt record for the previous send. Nothing here resends a message.", "es": "El ordenador conserva el estado del envío anterior. Aquí no se reenvía ningún mensaje."},
    "没有待核对的请求。关闭后再次按发送，不会自动发送。": {"en": "There are no requests to review. Close this panel and press Send again; nothing is sent automatically.", "es": "No hay solicitudes pendientes de revisión. Cierra el panel y pulsa Enviar otra vez; no se envía nada automáticamente."},
    "电脑已接收": {"en": "Received by the computer", "es": "Recibido por el ordenador"},
    "尚未发送到 DSH": {"en": "Not yet sent to DSH", "es": "Aún no se ha enviado a DSH"},
    "发送结果仍不确定": {"en": "Delivery is still uncertain", "es": "La entrega sigue sin confirmarse"},
    "电脑已确认接收，不需要重发。": {"en": "The computer confirmed receipt. There is no need to resend.", "es": "El ordenador confirmó la recepción. No es necesario reenviar."},
    "这个请求还没有交给 DSH，可以取消后保留草稿。": {"en": "This request has not been dispatched to DSH. You can cancel it and keep the draft.", "es": "Esta solicitud no se ha enviado a DSH. Puedes cancelarla y conservar el borrador."},
    "无法确认电脑是否已经接收。请先核对历史和队列；另发新消息仍可能重复执行。": {"en": "Receipt could not be confirmed. Check the conversation and queue first; sending a new message may execute the task twice.", "es": "No se pudo confirmar la recepción. Revisa la conversación y la cola; un nuevo mensaje podría ejecutar la tarea dos veces."},
    "确认已接收，清除此草稿": {"en": "Confirm receipt and clear this draft", "es": "Confirmar recepción y borrar este borrador"},
    "确认已接收，保留新草稿": {"en": "Confirm receipt and keep the new draft", "es": "Confirmar recepción y conservar el nuevo borrador"},
    "取消未发送的请求，保留草稿": {"en": "Cancel the unsent request and keep the draft", "es": "Cancelar la solicitud sin enviar y conservar el borrador"},
    "已核对，允许另发一条新消息": {"en": "I checked; allow a new message", "es": "Ya lo revisé; permitir un nuevo mensaje"},
    "状态已更新。关闭后再次按发送，不会自动发送。": {"en": "Status updated. Close this panel and press Send again; nothing is sent automatically.", "es": "Estado actualizado. Cierra el panel y pulsa Enviar otra vez; no se envía nada automáticamente."},
    "无法确认收件状态，请稍后重新检查。": {"en": "Receipt status could not be confirmed. Check again later.", "es": "No se pudo confirmar la recepción. Vuelve a comprobarlo más tarde."},
    "发送结果未确认，文字已保留。请先查看对话，再检查收件状态。": {"en": "Delivery is unconfirmed and your draft is kept. Check the conversation, then check receipt status.", "es": "La entrega no está confirmada y se conserva tu borrador. Revisa la conversación y luego el estado de recepción."},
    "复制结果未能确认。请重新检查最新地址，再手动复制；之前已开始的浏览器复制操作无法撤回。": {"en": "The copy result is unconfirmed. Recheck the latest address, then copy manually; a browser copy already started cannot be undone.", "es": "No se pudo confirmar la copia. Vuelve a comprobar la dirección más reciente y cópiala manualmente; una copia del navegador ya iniciada no se puede deshacer."},
    "这里只显示最近几条摘要，内容可能截断。请返回对话或电脑端进一步核对。": {"en": "Only a few recent summaries are shown, and content may be truncated. Check further in the conversation or on the computer.", "es": "Solo se muestran algunos resúmenes recientes y el contenido puede estar truncado. Revisa más en la conversación o en el ordenador."},
    "发送前先核对": {"en": "Review before sending", "es": "Revisar antes de enviar"},
    "这是本页首次向此对话发送。刷新或切换入口后，无法确认上一页的发送结果。请先核对历史和队列；即使未看到记录，也不代表任务未被接受。": {"en": "This is this page’s first send to this conversation. After a reload or entry switch, the previous page’s send outcome cannot be confirmed. Check history and the queue first; missing records do not prove the task was not accepted.", "es": "Es el primer envío de esta página a esta conversación. Tras recargar o cambiar de entrada, no se puede confirmar el resultado del envío anterior. Revisa el historial y la cola; no ver registros no demuestra que la tarea no se haya aceptado."},
    "继续后仍作为新消息，可能重复执行。确认不会发送，请返回输入框再次按发送。": {"en": "Continuing still creates a new message that may execute twice. Confirming does not send; return to the composer and press Send again.", "es": "Si continúas, será un mensaje nuevo que podría ejecutarse dos veces. Confirmar no envía nada; vuelve al cuadro de texto y pulsa Enviar de nuevo."},
    "当前已加载的最近内容（可能不完整）": {"en": "Recent loaded content (may be incomplete)", "es": "Contenido reciente cargado (puede estar incompleto)"},
    "当前没有已加载的消息；这不能证明此前未发送。": {"en": "No messages are loaded here; this does not prove nothing was sent before.", "es": "Aquí no hay mensajes cargados; esto no demuestra que antes no se enviara nada."},
    "返回对话核对历史与队列": {"en": "Return to check conversation history and queue", "es": "Volver para revisar el historial y la cola"},
    "本次读取的队列（也可能尚未反映已接受任务）": {"en": "Queue read now (may not yet show accepted tasks)", "es": "Cola leída ahora (puede que aún no muestre tareas aceptadas)"},
    "已核对，接受新消息可能重复执行": {"en": "Reviewed; I accept that a new message may execute twice", "es": "Revisado; acepto que un mensaje nuevo podría ejecutarse dos veces"},
    "内容、会话或连接已变化，请重新核对后再发送。": {"en": "Content, conversation or connection changed. Review again before sending.", "es": "El contenido, la conversación o la conexión ha cambiado. Revisa de nuevo antes de enviar."},
    "本次读取未见排队消息；这不能证明此前未发送。": {"en": "This read found no queued messages; this does not prove nothing was sent before.", "es": "Esta lectura no encontró mensajes en cola; esto no demuestra que antes no se enviara nada."},
    "队列未能读取，发送结果仍不确定。请在电脑端核对，或取消发送。": {"en": "The queue could not be read; the send outcome is still uncertain. Check on the computer or cancel sending.", "es": "No se pudo leer la cola; el resultado del envío sigue siendo incierto. Compruébalo en el ordenador o cancela el envío."},
    '此页面显示的是之前完成的验证。请重新打开备用页面，检查当前连接。': { en: 'This page shows an earlier verification. Reopen the backup page to check the current connection.', es: 'Esta página muestra una verificación anterior. Vuelve a abrir la página de respaldo para comprobar la conexión actual.' },
    '此备用入口缓存了旧版加密组件。请先打开备用页面完成正常更新，再返回原页面重新准备。': { en: 'This backup entry has an older cached encryption component. Open the backup page and complete its normal update, then return to the original page to prepare again.', es: 'Esta entrada de respaldo tiene un componente de cifrado antiguo en caché. Abre la página de respaldo, completa la actualización normal y vuelve a la página original para prepararla de nuevo.' },
    '打开备用页面以更新': { en: 'Open backup page to update', es: 'Abrir la página de respaldo para actualizar' },
    "准备备用入口": {"en": "Prepare backup", "es": "Preparar respaldo"},
    "首次使用请点击“准备备用入口”，在新窗口完成此浏览器的登录与加密验证。只有你主动点击并确认后才会传递凭据；复制地址始终不含凭据。": {"en": "Before first use, choose Prepare backup and verify sign-in and encryption in the new window. Credentials transfer only after your click and confirmation. Copied addresses never contain credentials.", "es": "Antes del primer uso, elige Preparar respaldo y verifica el inicio de sesión y el cifrado en la ventana nueva. Las credenciales solo se transfieren tras pulsar y confirmar. Las direcciones copiadas nunca contienen credenciales."},
    "准备会在新窗口打开当前备用入口，并将此会话的临时登录票据和加密密钥交给同一台电脑的该入口。验证成功后，此浏览器会记住该入口的登录与密钥。继续吗？": {"en": "Preparation opens the current backup in a new window and transfers this session’s temporary sign-in ticket and encryption key to that entry on the same computer. After verification, this browser remembers its sign-in and key. Continue?", "es": "La preparación abre el respaldo actual en una ventana nueva y transfiere el ticket temporal de inicio de sesión y la clave de cifrado a esa entrada del mismo ordenador. Tras la verificación, este navegador recuerda el inicio de sesión y la clave. ¿Continuar?"},
    "准备已取消或超时。请重新打开准备流程。": {"en": "Preparation was cancelled or timed out. Start it again.", "es": "La preparación se canceló o agotó el tiempo. Iníciala de nuevo."},
    "无法安全准备备用入口。请检查连接后重试。": {"en": "The backup could not be prepared safely. Check the connection and try again.", "es": "No se pudo preparar el respaldo de forma segura. Comprueba la conexión e inténtalo de nuevo."},
    "备用地址已更换。请重新准备。": {"en": "The backup address changed. Prepare it again.", "es": "La dirección de respaldo cambió. Prepárala de nuevo."},
    "正在备用页面验证登录、加密和浏览器存储…": {"en": "Verifying sign-in, encryption and browser storage on the backup page…", "es": "Verificando el inicio de sesión, el cifrado y el almacenamiento del navegador en la página de respaldo…"},
    "此浏览器的备用入口已完成登录与加密验证。请保存不含凭据的备用地址。": {"en": "This browser’s backup entry has passed sign-in and encryption verification. Save its credential-free address.", "es": "La entrada de respaldo de este navegador ha superado la verificación de inicio de sesión y cifrado. Guarda su dirección sin credenciales."},
    "无法确认备用入口已准备好。请重新检查。": {"en": "Backup preparation could not be confirmed. Check again.", "es": "No se pudo confirmar la preparación del respaldo. Compruébalo de nuevo."},
    "备用入口未能完成验证或保存。请重新准备。": {"en": "The backup could not finish verification or save its setup. Prepare it again.", "es": "El respaldo no pudo terminar la verificación o guardar la configuración. Prepáralo de nuevo."},
    "浏览器阻止了新窗口。请允许本次弹窗后重新点击“准备备用入口”。": {"en": "The browser blocked the new window. Allow this popup, then tap Prepare backup again.", "es": "El navegador bloqueó la ventana nueva. Permite esta ventana emergente y vuelve a pulsar Preparar respaldo."},
    "正在打开并验证备用入口…": {"en": "Opening and verifying the backup entry…", "es": "Abriendo y verificando la entrada de respaldo…"},
    "连接或密钥已更换。请重新准备备用入口。": {"en": "The connection or key changed. Prepare the backup again.", "es": "La conexión o la clave cambió. Prepara el respaldo de nuevo."},
    "准备已取消。": {"en": "Preparation cancelled.", "es": "Preparación cancelada."},
    "备用入口未能完成验证或保存。请关闭此窗口，返回原页面重新准备。": {"en": "The backup could not finish verification or save its setup. Close this window and start again from the original page.", "es": "El respaldo no pudo terminar la verificación o guardar la configuración. Cierra esta ventana y vuelve a empezar desde la página original."},
    "等待原页面确认此次备用入口准备…": {"en": "Waiting for the original page to confirm this preparation…", "es": "Esperando a que la página original confirme esta preparación…"},
    "正在验证此备用入口的登录与加密…": {"en": "Verifying sign-in and encryption at this backup entry…", "es": "Verificando el inicio de sesión y el cifrado en esta entrada de respaldo…"},
    "此浏览器的备用入口现已验证并保存。清除网站数据、更换浏览器或地址后，需要重新准备。": {"en": "This browser’s backup entry is verified and saved now. Clearing site data, changing browsers or replacing the address requires preparation again.", "es": "La entrada de respaldo de este navegador está verificada y guardada ahora. Si borras los datos del sitio, cambias de navegador o se reemplaza la dirección, tendrás que prepararla de nuevo."},
    "打开已验证的备用入口": {"en": "Open verified backup", "es": "Abrir respaldo verificado"},
    "仅在此浏览器保存。主备通道仍共享同一台电脑、网络和服务商。": {"en": "Saved only in this browser. Both tunnels still share the same computer, network and provider.", "es": "Se guarda solo en este navegador. Ambos túneles siguen compartiendo el mismo ordenador, red y proveedor."},

    "当前使用入口：": {"en": "Current entry:", "es": "Entrada actual:"},
    "你已从备用通道进入，当前页将它作为正在使用的入口。电脑上的主备槽位不会因此互换。": {"en": "You opened the backup tunnel, so this page treats it as the current entry. This does not swap the computer’s primary and backup slots.", "es": "Has abierto el túnel de respaldo, por lo que esta página lo trata como la entrada actual. Esto no intercambia las posiciones principal y de respaldo del ordenador."},
    "每次进入或刷新页面，请检查并保存另一条入口。在线前台会定期检查，另一入口更新后会再次提醒；后台或离线无法实时通知。新地址仍需手动准备和验证。": {"en": "Whenever you enter or refresh, check and save the other entry. While online and visible, this page checks periodically and reminds you when that entry changes. Background or offline pages cannot receive real-time updates. New addresses still need manual preparation and verification.", "es": "Cada vez que entres o actualices, comprueba y guarda la otra entrada. En línea y en primer plano, la página comprueba periódicamente y avisa si cambia. En segundo plano o sin conexión no hay avisos en tiempo real. Las direcciones nuevas aún requieren preparación y verificación manuales."},
    "当前地址不属于已确认的主备入口，无法安全选择另一条入口。请使用电脑提供的最新地址。": {"en": "This address does not match a verified primary or backup entry, so another entry cannot be selected safely. Use the latest address provided by the computer.", "es": "Esta dirección no coincide con una entrada principal o de respaldo verificada, por lo que no se puede seleccionar otra de forma segura. Usa la dirección más reciente proporcionada por el ordenador."},
    "当前没有另一条已验证可达的备用地址。请稍后重新检查。": {"en": "No other backup address is currently verified as reachable. Check again later.", "es": "No hay otra dirección de respaldo cuya accesibilidad esté verificada. Vuelve a comprobarlo más tarde."},
    "另一入口可达；此浏览器在该地址的登录与加密状态尚未验证。请先准备并验证，再保存备用地址。": {"en": "The other entry is reachable, but sign-in and encryption at that address have not been verified in this browser. Prepare and verify it before saving the backup address.", "es": "La otra entrada es accesible, pero no se han verificado el inicio de sesión ni el cifrado en esa dirección desde este navegador. Prepárala y verifícala antes de guardar la dirección de respaldo."},
    "此页面正在使用备用通道。保存此地址不会增加另一条可切换的通道。": {"en": "This page is using the backup tunnel. Saving this address does not give you another alternative tunnel.", "es": "Esta página está usando el túnel de respaldo. Guardar esta dirección no te proporciona otro túnel alternativo."},
    "当前主通道的管理归属未确认，备用启动已暂停以保留现有连接。请在电脑上先“停止桥接”，确认停止后再“启动桥接”，然后重新检查；期间手机连接会中断。": {"en": "Ownership of the current primary tunnel is unconfirmed, so backup startup is paused to preserve the existing connection. On the computer, use Stop bridge, confirm it has stopped, then use Start bridge and check again. Phone access will be interrupted during this process.", "es": "No se ha confirmado la propiedad del túnel principal, así que el inicio del respaldo está en pausa para conservar la conexión actual. En el ordenador, usa Detener puente, confirma que se haya detenido y luego usa Iniciar puente y vuelve a comprobar. El acceso desde el teléfono se interrumpirá durante este proceso."},
    "查看备用地址": {"en": "View backup address", "es": "Ver dirección alternativa"},
    "关闭提醒": {"en": "Dismiss reminder", "es": "Cerrar aviso"},
    "保存备用地址": {"en": "Save backup address", "es": "Guardar dirección de respaldo"},
    "保存当前备用地址": {"en": "Save the current backup address", "es": "Guardar la dirección de respaldo actual"},
    "网页刷新后，请保存当前备用地址。主地址失效时，可尝试打开它。": {"en": "After refreshing this page, save the current backup address. You can try it if the primary address stops working.", "es": "Tras actualizar esta página, guarda la dirección de respaldo actual. Puedes probarla si la dirección principal deja de funcionar."},
    "正在检查当前备用地址…": {"en": "Checking the current backup address…", "es": "Comprobando la dirección de respaldo actual…"},
    "请先完成当前页面的登录与加密验证。": {"en": "Complete sign-in and encryption verification on this page first.", "es": "Completa primero el inicio de sesión y la verificación del cifrado en esta página."},
    "当前连接方式不支持备用隧道。": {"en": "This connection mode does not support a backup tunnel.", "es": "Este modo de conexión no admite un túnel de respaldo."},
    "备用隧道未开启。请在电脑控制台中选择是否启用。": {"en": "The backup tunnel is off. You can choose to enable it in the computer console.", "es": "El túnel de respaldo está desactivado. Puedes activarlo desde la consola del ordenador."},
    "备用通道可达；此手机在该地址的登录与加密状态尚未验证。": {"en": "The backup tunnel is reachable. Sign-in and encryption at that address have not been verified on this phone.", "es": "El túnel de respaldo es accesible. El inicio de sesión y el cifrado en esa dirección no se han verificado en este teléfono."},
    "当前没有已验证可达的备用地址。请稍后重新检查。": {"en": "No backup address is currently verified as reachable. Check again later.", "es": "No hay ninguna dirección de respaldo cuya accesibilidad esté verificada. Vuelve a comprobarlo más tarde."},
    "已复制备用地址。请妥善保存，并先在此手机上完成该地址的登录与加密设置。": {"en": "Backup address copied. Save it and complete sign-in and encryption setup at that address on this phone first.", "es": "Dirección de respaldo copiada. Guárdala y completa primero el inicio de sesión y la configuración del cifrado en esa dirección desde este teléfono."},
    "浏览器未允许自动复制。地址已选中，请长按或使用复制快捷键。": {"en": "The browser did not allow automatic copying. The address is selected; long-press or use the copy shortcut.", "es": "El navegador no permitió copiar automáticamente. La dirección está seleccionada; mantén pulsado o usa el atajo de copiar."},
    "无法验证备用地址。请检查连接后重试。": {"en": "The backup address could not be verified. Check your connection and try again.", "es": "No se pudo verificar la dirección de respaldo. Comprueba la conexión e inténtalo de nuevo."},
    "备用地址已更换。旧地址可能失效；请在新地址重新完成登录与加密设置。": {"en": "The backup address has changed. The old address may stop working; complete sign-in and encryption setup again at the new address.", "es": "La dirección de respaldo ha cambiado. La anterior puede dejar de funcionar; completa de nuevo el inicio de sesión y la configuración del cifrado en la nueva dirección."},
    "不含凭据的备用地址": {"en": "Backup address without credentials", "es": "Dirección de respaldo sin credenciales"},
    "复制当前备用地址": {"en": "Copy current backup address", "es": "Copiar dirección de respaldo actual"},
    "选择地址以手动复制": {"en": "Select address to copy manually", "es": "Seleccionar dirección para copiarla manualmente"},
    "地址已选中，请长按或使用复制快捷键。": {"en": "Address selected. Long-press or use the copy shortcut.", "es": "Dirección seleccionada. Mantén pulsado o usa el atajo de copiar."},
    "打开备用地址": {"en": "Open backup address", "es": "Abrir dirección de respaldo"},
    "重新检查备用地址": {"en": "Check backup address again", "es": "Volver a comprobar dirección de respaldo"},
    "首次使用此备用地址，需要在同一手机浏览器中单独配对登录并配置端到端加密。主地址的登录状态不会自动共享；复制地址不会完成这些设置。": {"en": "Before first use, pair and sign in to this backup address and set up end-to-end encryption in the same phone browser. The primary address does not share its sign-in state automatically. Copying this address does not complete setup.", "es": "Antes del primer uso, empareja e inicia sesión en esta dirección de respaldo y configura el cifrado de extremo a extremo en el mismo navegador del teléfono. La dirección principal no comparte automáticamente el inicio de sesión. Copiar esta dirección no completa la configuración."},
    "主备通道仍依赖同一台电脑、网络和 Cloudflare，不能保证在这些服务故障时可用。": {"en": "Both tunnels still depend on the same computer, network and Cloudflare. They may both be unavailable if any of those fail.", "es": "Ambos túneles dependen del mismo ordenador, red y Cloudflare. Los dos pueden dejar de estar disponibles si alguno de estos falla."},
    '连接与兼容性': { en: 'Connection and compatibility', es: 'Conexión y compatibilidad' },
    '重新检测': { en: 'Check again', es: 'Volver a comprobar' },
    '版本未确认': { en: 'Version not confirmed', es: 'Versión no confirmada' },
    '来源未确认': { en: 'Distribution not confirmed', es: 'Distribución no confirmada' },
    'npm Web 版': { en: 'npm Web', es: 'Web npm' },
    '已自动选择旧版连接方式。': { en: 'The legacy connection adapter was selected automatically.', es: 'Se seleccionó automáticamente el adaptador de conexión antiguo.' },
    '已自动选择新版连接方式。': { en: 'The current connection adapter was selected automatically.', es: 'Se seleccionó automáticamente el adaptador de conexión actual.' },
    '“接口已实现”表示桥已提供此功能，不等于这个版本、模型和手机已经通过完整实测。实测范围见版本说明。': { en: '“Interface implemented” means the bridge provides this interface. It does not mean this version, model and phone have passed a complete live test. See release notes for actual test coverage.', es: '“Interfaz implementada” significa que el puente proporciona esa interfaz. No significa que esta versión, modelo y teléfono hayan superado una prueba real completa. Consulta las notas de versión para conocer las pruebas realizadas.' },
    '接口已实现': { en: 'Interface implemented', es: 'Interfaz implementada' },
    '当前连接未提供': { en: 'Not provided by this connection', es: 'No disponible en esta conexión' },
    '尚未验证': { en: 'Not verified', es: 'Sin verificar' },
    '当前连接未提供这个手机接口；详情见设置中的连接与兼容性。': { en: 'This connection does not provide this phone interface. See Connection and compatibility in Settings.', es: 'Esta conexión no proporciona esta interfaz móvil. Consulta Conexión y compatibilidad en Ajustes.' },
    '对话内容': { en: 'Conversation history', es: 'Historial de conversación' },
    '发送消息': { en: 'Send messages', es: 'Enviar mensajes' },
    '停止任务': { en: 'Stop task', es: 'Detener tarea' },
    '电脑文件': { en: 'Computer files', es: 'Archivos del ordenador' },
    '下载文件': { en: 'Download files', es: 'Descargar archivos' },
    '思考过程': { en: 'Reasoning', es: 'Razonamiento' },
    '计划模式': { en: 'Plan mode', es: 'Modo plan' },
    '提问与选择': { en: 'Questions and choices', es: 'Preguntas y opciones' },
    '操作授权': { en: 'Action approvals', es: 'Autorizaciones de acciones' },
    '原版历史图片': { en: 'Official history images', es: 'Imágenes del historial oficial' },
    '正在检测连接…': { en: 'Checking connection…', es: 'Comprobando conexión…' },
      '暂时无法刷新旧版内容，已保留当前内容并继续重试。': { en: 'The legacy content could not refresh temporarily. Current content is kept while reading retries continue.', es: 'No se pudo actualizar temporalmente el contenido antiguo. Se conserva el contenido actual mientras continúan los reintentos de lectura.' },
    '电脑上的 DSH 版本已变化，请刷新页面后重新连接。': { en: 'The DSH version on the computer changed. Refresh this page to reconnect.', es: 'La versión de DSH del ordenador ha cambiado. Actualiza esta página para reconectar.' },
    '已重新检测当前连接。': { en: 'Current connection checked.', es: 'Conexión actual comprobada.' },
    '检测失败，保留上次结果；请检查电脑连接后重试。': { en: 'The check failed; the previous result is retained. Check the computer connection and try again.', es: 'La comprobación falló; se conserva el resultado anterior. Comprueba la conexión con el ordenador e inténtalo de nuevo.' },
    // Startup/router failures can appear before the main UI has mounted.
    // dsh-lite-ui.js also keeps these startup strings when this bundle fails.
    '正在识别 DSH 版本': { en: 'Identifying the DSH version', es: 'Identificando la versión de DSH' },
    '连接组件不可用': { en: 'Connection component unavailable', es: 'Componente de conexión no disponible' },
    'DSH 手机版的连接组件未加载。请重新打开页面，或检查桥是否已更新。': {
      en: 'The DSH mobile connection component did not load. Reopen this page, or check whether the bridge has been updated.',
      es: 'No se cargó el componente de conexión de DSH para móviles. Vuelve a abrir esta página o comprueba si el puente se ha actualizado.' },
    '连接不可用': { en: 'Connection unavailable', es: 'Conexión no disponible' },
    '旧版 DSH 连接组件': { en: 'Legacy DSH connector', es: 'Conector de DSH anterior' },
    '新版 DSH 连接组件': { en: 'Current DSH connector', es: 'Conector de DSH actual' },
    '手机界面组件': { en: 'Phone interface', es: 'Interfaz del teléfono' },
    '{name}（{path}）': { en: '{name} ({path})', es: '{name} ({path})' },
    '、': { en: ', ', es: ', ' },
    'DSH 手机组件未加载：{components}。已重试 2 次，请检查连接后刷新桥页面。': {
      en: 'DSH phone components did not load: {components}. Two retries failed. Check the connection, then refresh the bridge page.',
      es: 'No se cargaron los componentes de DSH para el teléfono: {components}. Fallaron dos reintentos. Comprueba la conexión y actualiza la página del puente.' },
    '加密连接或设备授权尚未准备好，请用电脑控制台复制完整地址重新打开。': {
      en: 'The encrypted connection or device authorization is not ready. Copy the full link from the computer console and reopen it.',
      es: 'La conexión cifrada o la autorización del dispositivo no está lista. Copia el enlace completo de la consola del ordenador y vuelve a abrirlo.' },
    '无法识别电脑上的 DSH 版本（HTTP {status}）。': {
      en: 'Could not identify the computer\'s DSH version (HTTP {status}).',
      es: 'No se pudo identificar la versión de DSH del ordenador (HTTP {status}).' },
    '这台电脑的 DSH 协议尚未得到验证。请在电脑上检查 DSH 版本后重新连接；手机不会改用未加密的原版界面。': {
      en: 'This computer\'s DSH protocol is unverified. Check the DSH version on the computer, then reconnect. The phone will not fall back to the unencrypted original interface.',
      es: 'El protocolo de DSH de este ordenador no está verificado. Revisa la versión de DSH en el ordenador y reconecta. El teléfono no usará la interfaz original sin cifrar.' },
    '连接 DSH 失败，请重试。': { en: 'Could not connect to DSH. Please retry.', es: 'No se pudo conectar con DSH. Vuelve a intentarlo.' },
    // ── 连接状态 / 侧栏 ─────────────────────────────────────────────────────
    '正在连接': { en: 'Connecting', es: 'Conectando' },
    '已连接': { en: 'Connected', es: 'Conectado' },
    '我': { en: 'Me', es: 'Yo' },
    '连接断开': { en: 'Disconnected', es: 'Sin conexión' },
    '模型请求失败': { en: 'Model request failed', es: 'Falló la solicitud al modelo' },
    'DSH 的模型服务拒绝了凭据（401）。请在电脑端更新 API key 后重试。': { en: 'The model service rejected DSH\'s credentials (401). Update the API key on your computer, then try again.', es: 'El servicio del modelo rechazó las credenciales de DSH (401). Actualiza la clave API en el ordenador y vuelve a intentarlo.' },
    'DSH 的模型账户余额不足。请在电脑端检查账户后重试。': { en: 'The DSH model account has insufficient balance. Check the account on your computer, then try again.', es: 'La cuenta del modelo de DSH no tiene saldo suficiente. Revisa la cuenta en el ordenador y vuelve a intentarlo.' },
    'DSH 的模型服务请求过于频繁。请稍后重试。': { en: 'DSH\'s model service is rate limiting requests. Try again shortly.', es: 'El servicio del modelo de DSH está limitando las solicitudes. Inténtalo de nuevo más tarde.' },
    '模型请求未完成，请在电脑端检查 DSH 后重试。': { en: 'The model request did not finish. Check DSH on your computer, then try again.', es: 'La solicitud al modelo no finalizó. Revisa DSH en el ordenador y vuelve a intentarlo.' },
    '重连': { en: 'Reconnect', es: 'Reconectar' },
    '重新连接': { en: 'Reconnect', es: 'Reconectar' },
    '正在加载项目…': { en: 'Loading projects…', es: 'Cargando proyectos…' },
    '正在加载对话列表…': { en: 'Loading conversations…', es: 'Cargando conversaciones…' },
    '没有匹配的项目。': { en: 'No matching project.', es: 'Ningún proyecto coincide.' },
    '还没有项目。点击“添加项目”。': { en: 'No projects yet. Tap “Add project”.', es: 'Aún no hay proyectos. Toca «Añadir proyecto».' },
    '先选择项目。': { en: 'Pick a project first.', es: 'Elige un proyecto primero.' },
    '没有匹配的对话。': { en: 'No matching conversation.', es: 'Ninguna conversación coincide.' },
    '这个项目还没有对话。': { en: 'This project has no conversations yet.', es: 'Este proyecto aún no tiene conversaciones.' },
    '未命名项目': { en: 'Untitled project', es: 'Proyecto sin nombre' },
    '未命名对话': { en: 'Untitled conversation', es: 'Conversación sin título' },
    '选择一个对话': { en: 'Pick a conversation', es: 'Elige una conversación' },
    '选择项目和对话，或新建对话。': { en: 'Pick a project and conversation, or start a new one.', es: 'Elige un proyecto y una conversación, o crea una nueva.' },
    '这段对话还没有消息。': { en: 'No messages in this conversation yet.', es: 'Esta conversación aún no tiene mensajes.' },
    '这段对话暂无可显示的轨迹。': { en: 'Nothing to show on the activity tab yet.', es: 'Aún no hay actividad que mostrar.' },
    '正在加载对话内容…': { en: 'Loading conversation…', es: 'Cargando la conversación…' },
    '＋ 新对话': { en: '+ New conversation', es: '+ Nueva conversación' },
    '＋ 添加项目': { en: '+ Add project', es: '+ Añadir proyecto' },
    '项目': { en: 'Projects', es: 'Proyectos' },
    '对话': { en: 'Conversation', es: 'Conversación' },
    '轨迹': { en: 'Activity', es: 'Actividad' },
    '文件': { en: 'Files', es: 'Archivos' },
    '原版界面': { en: 'Full app', es: 'App completa' },
    '停止': { en: 'Stop', es: 'Detener' },
    '正在停止…': { en: 'Stopping…', es: 'Deteniendo…' },
    '加载更早内容': { en: 'Load earlier', es: 'Cargar anteriores' },
    '正在加载…': { en: 'Loading…', es: 'Cargando…' },
    '重试': { en: 'Retry', es: 'Reintentar' },
    '关闭': { en: 'Close', es: 'Cerrar' },
    '查看完整说明': { en: 'Read full details', es: 'Leer detalles completos' },

    // ── 输入区 ─────────────────────────────────────────────────────────────
    '给 DSH 发送消息…': { en: 'Message DSH…', es: 'Escribe a DSH…' },
    '待发送': { en: 'ready to send', es: 'listo para enviar' },
    '上传文件': { en: 'Upload file', es: 'Subir archivo' },
    '语音输入': { en: 'Voice input', es: 'Entrada de voz' },
    '语音输入失败。': { en: 'Voice input failed.', es: 'Falló la entrada de voz.' },
    '语音语言': { en: 'Voice language', es: 'Idioma de voz' },
    '跟着界面语言': { en: 'Same as interface', es: 'Igual que la interfaz' },
    '停止': { en: 'Stop', es: 'Detener' },
    '↑ 回到底部': { en: '↓ Back to bottom', es: '↓ Ir al final' },

    // ── 浮动条 / 设置菜单 ──────────────────────────────────────────────────
    '模型': { en: 'Model', es: 'Modelo' },
    '工具组': { en: 'Tools', es: 'Herramientas' },
    '工具配置': { en: 'Tool setup', es: 'Configuración de herramientas' },
    '模式': { en: 'Mode', es: 'Modo' },
    '计划/目标': { en: 'Plan/Goal', es: 'Plan/Meta' },
    '余额': { en: 'Balance', es: 'Saldo' },
    '余额 …': { en: 'Balance …', es: 'Saldo …' },
    '余额 —': { en: 'Balance —', es: 'Saldo —' },
    '余额 ?': { en: 'Balance ?', es: 'Saldo ?' },
    '点一下刷新': { en: 'Tap to refresh', es: 'Toca para actualizar' },
    '内网/外网': { en: 'LAN/WAN', es: 'LAN/WAN' },
    '压缩上下文': { en: 'Compact', es: 'Compactar' },
    '连接地址（内网/外网）': { en: 'Connection address (LAN/WAN)', es: 'Dirección de conexión (LAN/WAN)' },
    '看余额': { en: 'Check balance', es: 'Ver saldo' },
    '语言': { en: 'Language', es: 'Idioma' },
    '切换到 Codex': { en: 'Switch to Codex', es: 'Cambiar a Codex' },
    '打开原版界面': { en: 'Open the full app', es: 'Abrir la app completa' },
    'DSH 手机版': { en: 'DSH mobile', es: 'DSH móvil' },

    // ── 选择面板 ───────────────────────────────────────────────────────────
    '选择模型': { en: 'Choose model', es: 'Elegir modelo' },
    '此版本不支持选择模型，请在电脑端操作。': { en: 'This DSH version cannot change models here. Use the desktop app.', es: 'Esta versión de DSH no permite cambiar el modelo aquí. Usa la aplicación de escritorio.' },
    '此版本不支持选择工具配置，请在电脑端操作。': { en: 'This DSH version cannot change tool setup here. Use the desktop app.', es: 'Esta versión de DSH no permite cambiar las herramientas aquí. Usa la aplicación de escritorio.' },
    '此版本不支持目标，请在电脑端操作。': { en: 'This DSH version cannot edit goals here. Use the desktop app.', es: 'Esta versión de DSH no permite editar metas aquí. Usa la aplicación de escritorio.' },
    '此版本不支持计划模式，请在电脑端操作。': { en: 'This DSH version cannot change plan mode here. Use the desktop app.', es: 'Esta versión de DSH no permite cambiar el modo plan aquí. Usa la aplicación de escritorio.' },
    '此版本不支持压缩上下文，请在电脑端操作。': { en: 'This DSH version cannot compact context here. Use the desktop app.', es: 'Esta versión de DSH no permite compactar el contexto aquí. Usa la aplicación de escritorio.' },
    '下轮模型': { en: 'Next-turn model', es: 'Modelo para el próximo turno' },
    '上轮模型': { en: 'Last-used model', es: 'Modelo usado anteriormente' },
    '下轮模型未报告。': { en: 'Next-turn model is not reported.', es: 'No se informa el modelo del próximo turno.' },
    '当前工具配置': { en: 'Current tool setup', es: 'Configuración actual de herramientas' },
    '当前工具配置未报告。': { en: 'Current tool setup is not reported.', es: 'No se informa la configuración de herramientas.' },
    '对话开始后不能更换工具配置，请新建对话。': { en: 'Tool setup is locked after the first turn. Start a new conversation to change it.', es: 'La configuración se bloquea tras el primer turno. Crea una conversación nueva para cambiarla.' },
    '此版本未报告能否更换；若被拒绝，请新建对话。': { en: 'This version does not report whether switching is allowed. If rejected, start a new conversation.', es: 'Esta versión no indica si se puede cambiar. Si se rechaza, crea una conversación nueva.' },
    '标准工具': { en: 'Standard tools', es: 'Herramientas estándar' },
    '代码工具': { en: 'Code tools', es: 'Herramientas de código' },
    '精简工具': { en: 'Minimal tools', es: 'Herramientas mínimas' },
    '插件开发': { en: 'Plugin development', es: 'Desarrollo de complementos' },
    '默认配置': { en: 'Default', es: 'Predeterminado' },
    '不可用': { en: 'Unavailable', es: 'No disponible' },
    '正在切换…': { en: 'Switching…', es: 'Cambiando…' },
    '已切换': { en: 'Switched', es: 'Cambiado' },
    '对话已切换，请重新打开。': { en: 'Conversation changed. Reopen this list.', es: 'La conversación cambió. Vuelve a abrir esta lista.' },
    '失败': { en: 'Failed', es: 'Falló' },
    '未知': { en: 'Unknown', es: 'Desconocido' },
    '读不到列表：': { en: 'Could not load options: ', es: 'No se pudieron cargar las opciones: ' },
    '思考强度': { en: 'reasoning effort', es: 'esfuerzo de razonamiento' },
    '选择模式（goal / 计划等）': { en: 'Choose mode (goal / plan…)', es: 'Elegir modo (meta / plan…)' },
    '计划 / 目标模式': { en: 'Plan / goal mode', es: 'Modo plan / meta' },
    '连接地址': { en: 'Connection address', es: 'Dirección de conexión' },
    '正在读取…': { en: 'Reading…', es: 'Leyendo…' },
    '电脑没有报回可选项。': { en: 'The computer reported no options.', es: 'El ordenador no devolvió opciones.' },
    '切到这个地址': { en: 'Switch to this address', es: 'Cambiar a esta dirección' },
    '就是你现在用的这条': { en: 'the one you are using', es: 'la que ya usas' },
    '内网（同一个 WiFi）': { en: 'LAN (same WiFi)', es: 'LAN (mismo WiFi)' },
    '内网（HTTPS，全链路加密）': { en: 'LAN (HTTPS, encrypted end to end)', es: 'LAN (HTTPS, cifrado de extremo a extremo)' },
    '外网（隧道）': { en: 'WAN (tunnel)', es: 'WAN (túnel)' },
    '现在看不到内网地址（不在同一个 WiFi，或者电脑没连内网）。':
      { en: 'No LAN address is visible right now (you are not on the same WiFi, or the computer has no LAN).',
        es: 'Ahora no se ve ninguna dirección LAN (no estás en el mismo WiFi o el ordenador no tiene LAN).' },
    '桥没有报回地址。': { en: 'The bridge reported no address.', es: 'El puente no devolvió direcciones.' },
    '配对码：': { en: 'Pairing code: ', es: 'Código de emparejamiento: ' },

    // ── 加密状态（E3/E4）──────────────────────────────────────────────────
    '已加密': { en: 'Encrypted', es: 'Cifrado' },
    '缺密钥': { en: 'No key', es: 'Sin clave' },
    '未加密': { en: 'Not encrypted', es: 'Sin cifrar' },
    '这条地址里没有加密密钥，所以内容通道用不了 —— 发送键会变灰、对话也加载不出来。请用带 #k= 的完整地址重新打开（电脑控制台里的「复制链接」给出的那条）。':
      { en: 'This address has no encryption key, so the content channel is unavailable — the send button stays grey and conversations will not load. Reopen the full link that contains #k= (use “Copy link” in the desktop console).',
        es: 'Esta dirección no tiene clave de cifrado, así que el canal de contenido no funciona: el botón de enviar queda gris y las conversaciones no cargan. Vuelve a abrir el enlace completo que incluye #k= (usa «Copiar enlace» en la consola del ordenador).' },
    '对话内容在手机和电脑之间是加密的；中间的中继看不到正文。':
      { en: 'Conversation content is encrypted between phone and computer; the relay cannot read it.',
        es: 'El contenido se cifra entre el teléfono y el ordenador; el repetidor no puede leerlo.' },

    // ── 弹窗 / 通知 ────────────────────────────────────────────────────────
    '选择电脑上的文件夹': { en: 'Choose a folder on the computer', es: 'Elige una carpeta del ordenador' },
    '电脑文件夹路径': { en: 'Computer folder path', es: 'Ruta de la carpeta' },
    '取消': { en: 'Cancel', es: 'Cancelar' },
    '选择此文件夹': { en: 'Use this folder', es: 'Usar esta carpeta' },
    '浏览': { en: 'Browse', es: 'Examinar' },
    '电脑工作区文件': { en: 'Computer workspace files', es: 'Archivos del espacio de trabajo' },
    '↑ 上一级': { en: '↑ Up', es: '↑ Subir' },
    '项目根目录': { en: 'project root', es: 'raíz del proyecto' },
    '加载更多文件': { en: 'Load more files', es: 'Cargar más archivos' },
    '筛选当前列表': { en: 'Filter this list', es: 'Filtrar esta lista' },
    '当前列表没有匹配的文件。': { en: 'No matching file in the loaded list.', es: 'No hay archivos coincidentes en la lista cargada.' },
    '文本预览': { en: 'Text preview', es: 'Vista previa del texto' },
    '预览': { en: 'Preview', es: 'Vista previa' },
    '关闭预览': { en: 'Close preview', es: 'Cerrar vista previa' },
    '仅预览前 64 KB，保存可下载完整文件。': { en: 'Preview limited to the first 64 KB. Save to download the complete file.', es: 'La vista previa muestra los primeros 64 KB. Guarda para descargar el archivo completo.' },
    '此文件不支持文本预览，可保存后打开。': { en: 'Text preview is unavailable for this file. Save it to open it.', es: 'Este archivo no admite vista previa de texto. Guárdalo para abrirlo.' },
    '空文本文件。': { en: 'Empty text file.', es: 'Archivo de texto vacío.' },
    '文件已读取，请点“保存”下载到手机。': { en: 'File loaded. Tap Save to download it to your phone.', es: 'Archivo cargado. Pulsa Guardar para descargarlo al teléfono.' },
    '同步旧版 DSH 授权或询问失败，请重连。': { en: 'Could not sync legacy DSH approvals or questions. Reconnect to retry.', es: 'No se pudieron sincronizar los permisos o preguntas de DSH antiguo. Reconecta para reintentar.' },
    '此旧版 DSH 仅支持 PNG、JPEG、WebP 和 GIF 图片附件。': { en: 'This legacy DSH supports only PNG, JPEG, WebP, and GIF image attachments.', es: 'Este DSH antiguo solo admite imágenes PNG, JPEG, WebP y GIF como adjuntos.' },
    '图片超过 4 MB，未上传。': { en: 'Image exceeds 4 MB and was not uploaded.', es: 'La imagen supera los 4 MB y no se ha subido.' },
    '图片附件已过期，请重新上传后发送。': { en: 'Image attachment expired. Upload it again before sending.', es: 'El adjunto de imagen ha caducado. Vuelve a subirlo antes de enviar.' },
    '上传图片失败，请重新选择图片后重试。': { en: 'Image upload failed. Select the image again and retry.', es: 'Falló la subida de la imagen. Selecciónala de nuevo y reintenta.' },
    '上传图片': { en: 'Upload image', es: 'Subir imagen' },
    '复制': { en: 'Copy', es: 'Copiar' },
    '已复制': { en: 'Copied', es: 'Copiado' },
    '复制失败': { en: 'Copy failed', es: 'No se pudo copiar' },
    '进行中': { en: 'running', es: 'en curso' },
    '已完成': { en: 'done', es: 'terminado' },
    '思考': { en: 'Thinking', es: 'Razonamiento' },
    '工具': { en: 'Tool', es: 'Herramienta' },
    '消息': { en: 'Message', es: 'Mensaje' },
    '文件': { en: 'File', es: 'Archivo' },
    '图片': { en: 'Image', es: 'Imagen' },
    '↓ 保存 ': { en: '↓ Save ', es: '↓ Guardar ' },
    '↓ 下载 ': { en: '↓ Download ', es: '↓ Descargar ' },
    '提交回答': { en: 'Submit answer', es: 'Enviar respuesta' },
    '提交全部回答': { en: 'Submit all answers', es: 'Enviar todas las respuestas' },
    '允许': { en: 'Allow', es: 'Permitir' },
    '拒绝': { en: 'Reject', es: 'Rechazar' },

    // ── 静态界面里补挂 data-i18n 时缺的词条 ─────────────────────────────────
    // ★ 这一批的来由：dsh-lite.html 里**大量静态元素压根没挂 data-i18n**，
    //   而 i18n.js 只处理带这个属性的元素 —— 所以切了语言它们还是中文。
    //   使用者的原话：「英语，西班牙语的时候不是所有的都改变」。
    '当前项目': { en: 'Current project', es: 'Proyecto actual' },
    '详情': { en: 'Details', es: 'Detalles' },
    '收起': { en: 'Collapse', es: 'Contraer' },
    // 补齐静态界面那 71 处 data-i18n 之后，扫出来缺的就是下面这些。
    // 属性值（中文原文）就是这里的 key —— 两边必须**一字不差**，包括全角符号。
    'DSH · 手机版': { en: 'DSH · Mobile', es: 'DSH · Móvil' },
    'DSH 导航': { en: 'DSH navigation', es: 'Navegación de DSH' },
    '项目与对话': { en: 'Projects and chats', es: 'Proyectos y conversaciones' },
    '项目和对话': { en: 'Projects and chats', es: 'Proyectos y conversaciones' },
    '新建对话': { en: 'New chat', es: 'Nueva conversación' },
    '查看轨迹': { en: 'View activity', es: 'Ver actividad' },
    '看电脑屏幕': { en: 'View computer screen', es: 'Ver la pantalla del ordenador' },
    '添加项目': { en: 'Add project', es: 'Añadir proyecto' },
    '搜索项目和对话': { en: 'Search projects and chats', es: 'Buscar proyectos y conversaciones' },
    '搜索当前项目和对话': {
      en: 'Search the current project and chat',
      es: 'Buscar el proyecto y la conversación actuales'
    },
    '设置': { en: 'Settings', es: 'Ajustes' },
    '关闭项目列表': { en: 'Close project list', es: 'Cerrar la lista de proyectos' },
    '探索未尽之境': { en: 'Uncharted Realms', es: 'Parajes inexplorados' },
    '项目列表': { en: 'Project list', es: 'Lista de proyectos' },
    '对话列表': { en: 'Chat list', es: 'Lista de conversaciones' },
    '对话视图': { en: 'Chat views', es: 'Vistas de la conversación' },
    '待处理请求': { en: 'Pending requests', es: 'Solicitudes pendientes' },
    '排队中的消息': { en: 'Queued messages', es: 'Mensajes en cola' },
    '发送给 DSH 的消息': { en: 'Message to DSH', es: 'Mensaje para DSH' },
    '模型、工具配置和目标': { en: 'Model, tools and goal', es: 'Modelo, herramientas y meta' },
    '发送': { en: 'Send', es: 'Enviar' },
    '这里选择的是电脑目录，手机文件不会成为项目目录。': {
      en: 'This picks a folder on the computer; files on your phone do not become the project folder.',
      es: 'Aquí eliges una carpeta del ordenador; los archivos del teléfono no se convierten en la carpeta del proyecto.'
    },
    // 注意：JS 里要写两个反斜杠，HTML 属性里是一个 —— t() 拿到的是一个
    '例如 D:\\项目\\我的应用': { en: 'e.g. D:\\Projects\\MyApp', es: 'p. ej. D:\\Proyectos\\MiApp' },
    '只显示当前对话所属项目。点文件读取后，再点“保存”下载到手机。': {
      en: 'Only the current chat’s project is shown. Tap a file to read it, then tap Save to download it to your phone.',
      es: 'Solo se muestra el proyecto de la conversación actual. Toca un archivo para leerlo y luego Guardar para descargarlo al teléfono.'
    },
    '当前连接尚不能在手机端处理 DSH 的授权、选择或询问。遇到这类步骤，请在电脑端完成；对话内容仍可在此查看。': {
      en: 'This connection cannot yet handle DSH approvals, choices or questions from the phone. Finish those steps on the computer; the conversation is still readable here.',
      es: 'Esta conexión todavía no puede gestionar aprobaciones, opciones ni preguntas de DSH desde el teléfono. Complétalas en el ordenador; la conversación sigue siendo visible aquí.'
    },
    // 渲染函数里原本写死中文的那几处（renderControls / renderFiles / 余额面板）
    '正在创建…': { en: 'Creating…', es: 'Creando…' },
    '正在创建对话': { en: 'Creating a chat', es: 'Creando una conversación' },
    '正在添加…': { en: 'Adding…', es: 'Añadiendo…' },
    '正在停止…': { en: 'Stopping…', es: 'Deteniendo…' },
    '正在加载…': { en: 'Loading…', es: 'Cargando…' },
    '添加项目失败。请检查电脑上的文件夹路径。': {
      en: 'Could not add the project. Check the folder path on the computer.',
      es: 'No se pudo añadir el proyecto. Comprueba la ruta de la carpeta en el ordenador.'
    },
    '读取电脑文件夹失败，请重试。': {
      en: 'Could not read the folders on the computer — try again.',
      es: 'No se pudieron leer las carpetas del ordenador; inténtalo de nuevo.'
    },
    '读取电脑文件失败，请重试。': {
      en: 'Could not read files on the computer — try again.',
      es: 'No se pudieron leer los archivos del ordenador; inténtalo de nuevo.'
    },
    '读取文件失败，请重试。': {
      en: 'Could not read the file — try again.',
      es: 'No se pudo leer el archivo; inténtalo de nuevo.'
    },
    '↓ 重试': { en: '↓ Retry', es: '↓ Reintentar' },
    '没有拿到数据': { en: 'No data came back', es: 'No llegaron datos' },
    '读不到余额。这个功能走控制台端点，需要已登录的会话。': {
      en: 'Could not read the balance. This uses the console endpoint and needs a signed-in session.',
      es: 'No se pudo leer el saldo. Usa el endpoint de la consola y necesita una sesión iniciada.'
    },
    // 交互卡片（授权 / 选择 / 提问）和文件列表的兜底文案
    '需要授权': { en: 'Approval needed', es: 'Se necesita autorización' },
    '请选择': { en: 'Choose one', es: 'Elige una opción' },
    '需要回答': { en: 'Answer needed', es: 'Se necesita respuesta' },
    'DSH 请求授权：': { en: 'DSH requests approval: ', es: 'DSH solicita autorización: ' },
    'DSH 正在等待你的回复。': {
      en: 'DSH is waiting for your reply.',
      es: 'DSH está esperando tu respuesta.'
    },
    '当前连接无法从手机回复，请在电脑端处理。': {
      en: 'This connection cannot reply from the phone — please handle it on the computer.',
      es: 'Esta conexión no puede responder desde el teléfono; hazlo en el ordenador.'
    },
    '正在读取文件…': { en: 'Reading files…', es: 'Leyendo archivos…' },
    // C11 的另一半：列表**读失败**时的说明（原来会伪装成"你还没有项目"）
    '读不到项目列表，请重试。': {
      en: 'Could not load the project list — try again.',
      es: 'No se pudo cargar la lista de proyectos; inténtalo de nuevo.'
    },
    '电脑报回来的项目列表格式不对。': {
      en: 'The computer returned an unexpected project list.',
      es: 'El ordenador devolvió una lista de proyectos inesperada.'
    },
    '读不到对话列表，请重试。': {
      en: 'Could not load the chat list — try again.',
      es: 'No se pudo cargar la lista de conversaciones; inténtalo de nuevo.'
    },
    // D1：地址变化 / 任务完成时通知我
    '地址变化时通知我': { en: 'Notify me when the address changes', es: 'Avisarme cuando cambie la dirección' },
    '地址变化时通知我（先「添加到主屏幕」）': {
      en: 'Notify me when the address changes (first: Add to Home Screen)',
      es: 'Avisarme cuando cambie la dirección (primero: Añadir a inicio)'
    },
    '通知已开启': { en: 'Notifications are on', es: 'Las notificaciones están activadas' },
    '正在开启…': { en: 'Turning on…', es: 'Activando…' },
    '通知被拒绝了 —— 去手机「设置」里允许这个网页的通知。': {
      en: 'Notifications were blocked — allow them for this site in your phone settings.',
      es: 'Se bloquearon las notificaciones; permítelas para este sitio en los ajustes del teléfono.'
    },
    '电脑那边还没准备好推送密钥（': {
      en: 'The computer has no push key yet (',
      es: 'El ordenador todavía no tiene clave de notificaciones ('
    },
    '订阅没被接受（': { en: 'The subscription was not accepted (', es: 'No se aceptó la suscripción (' },
    '开启通知失败。': { en: 'Could not turn on notifications.', es: 'No se pudieron activar las notificaciones.' },
    // 复制：助手那条复制的是**整轮**（一轮回复在界面上是好几条 record）
    '复制整轮': { en: 'Copy whole reply', es: 'Copiar toda la respuesta' },
    // 看电脑屏幕（这几条原来都写死成中文，切语言不跟着变）
    '电脑屏幕': { en: 'Computer screen', es: 'Pantalla del ordenador' },
    '再看一次': { en: 'Take another', es: 'Otra captura' },
    '正在抓屏…': { en: 'Capturing…', es: 'Capturando…' },
    '抓屏失败。': { en: 'Screen capture failed.', es: 'La captura de pantalla falló.' },
    '这个版本还不支持看电脑屏幕，请更新桥。': {
      en: 'This version cannot capture the screen yet — update the bridge.',
      es: 'Esta versión aún no puede capturar la pantalla; actualiza el puente.'
    },
    // 授权范围（DSH 的「权限预设」）。中文标签照抄电脑端：
    // 仅可查看 / 工作区内修改 / 完全权限；英文照抄 DSH 内置的
    // Read Only / Workspace Write / Full access。
    '授权范围': { en: 'Access scope', es: 'Alcance de acceso' },
    '选择授权范围': { en: 'Choose access scope', es: 'Elegir el alcance de acceso' },
    '仅可查看': { en: 'Read Only', es: 'Solo lectura' },
    '工作区内修改': { en: 'Workspace Write', es: 'Escritura en el espacio de trabajo' },
    '完全权限': { en: 'Full access', es: 'Acceso total' },
    '只能看，不能改文件、不能执行命令。': {
      en: 'View only — cannot change files or run commands.',
      es: 'Solo ver: no puede cambiar archivos ni ejecutar comandos.'
    },
    '可以在项目目录里改文件、执行命令；越界操作仍会询问。': {
      en: 'Can change files and run commands inside the project folder; anything outside it still asks first.',
      es: 'Puede cambiar archivos y ejecutar comandos dentro del proyecto; fuera de él seguirá preguntando.'
    },
    '减少确认步骤，可直接执行敏感操作、修改文件、运行外部命令。': {
      en: 'Fewer confirmations: sensitive operations, file changes and external commands can run directly.',
      es: 'Menos confirmaciones: puede ejecutar directamente operaciones sensibles, cambios de archivos y comandos externos.'
    },
    '授权范围决定这次对话能做多少事。它只影响当前对话；改完立刻生效，不会重开对话。': {
      en: 'The access scope decides how much this conversation may do. It affects only this conversation, takes effect immediately, and does not restart it.',
      es: 'El alcance de acceso decide cuánto puede hacer esta conversación. Solo afecta a esta conversación, se aplica al momento y no la reinicia.'
    },
    '正在切换…': { en: 'Switching…', es: 'Cambiando…' },
    '已切换为': { en: 'Switched to ', es: 'Cambiado a ' },
    '没能切换：': { en: 'Could not switch: ', es: 'No se pudo cambiar: ' },
    '切换失败：': { en: 'Switch failed: ', es: 'Error al cambiar: ' },
    '此版本不支持切换授权范围，请在电脑端操作。': {
      en: 'This version cannot change the access scope; use the computer.',
      es: 'Esta versión no puede cambiar el alcance de acceso; usa el ordenador.'
    },
    '确认启用完全权限？': { en: 'Turn on Full access?', es: '¿Activar el acceso total?' },
    '仅建议在你信任后续任务时使用。': {
      en: 'Only do this when you trust what the agent will do next.',
      es: 'Hazlo solo si confías en lo que hará el agente a continuación.'
    },
    '保存到手机': { en: 'Save to phone', es: 'Guardar en el teléfono' },
    '已保存': { en: 'Saved', es: 'Guardado' },
    '已开始下载': { en: 'Download started', es: 'Descarga iniciada' },
    '存不了，长按图片试试': {
      en: 'Could not save — try long-pressing the image',
      es: 'No se pudo guardar; mantén pulsada la imagen'
    },
    '重试读取': { en: 'Retry', es: 'Reintentar' },
    '文件列表未加载。请点下方“重试读取”。': {
      en: 'The file list did not load. Tap Retry below.',
      es: 'La lista de archivos no se cargó. Toca Reintentar abajo.'
    },
    '此文件夹没有文件。': { en: 'This folder has no files.', es: 'Esta carpeta no tiene archivos.' },

    // ── 记录里的图片预览（C24）──────────────────────────────────────────────
    // ★ 这三条原来**漏了**：C24 加图片预览时写了文案却没进字典，
    //   于是切到英文 / 西班牙语时，图片那一块还是中文。
    //   使用者的原话就是「英语，西班牙语的时候不是所有的都改变」。
    //   （t() 找不到词条会原样返回中文，这个兜底本身是对的；漏了就是这个表现。）
    '点一下加载图片': { en: 'Tap to load the image', es: 'Toca para cargar la imagen' },
    '图片附件标识无效。': { en: 'Invalid image attachment identifier.', es: 'Identificador de adjunto de imagen no válido.' },
    '这个 DSH 版本尚不支持按附件标识读取图片。': { en: 'This DSH version does not support reading images by attachment ID.', es: 'Esta versión de DSH no permite leer imágenes por su identificador de adjunto.' },
    'DSH 找不到这张图片，或它不属于当前对话。': { en: 'DSH cannot find this image, or it does not belong to this conversation.', es: 'DSH no encuentra esta imagen o no pertenece a esta conversación.' },
    '图片超过安全预览限制。': { en: 'The image exceeds the safe preview limits.', es: 'La imagen supera los límites de vista previa segura.' },
    '图片读取失败，请检查连接后重试。': { en: 'Image read failed. Check the connection and retry.', es: 'Falló la lectura de la imagen. Comprueba la conexión y reintenta.' },
    '图片响应没有通过加密验证。': { en: 'The image response did not pass encryption verification.', es: 'La respuesta de imagen no pasó la verificación de cifrado.' },
    '图片格式不受支持。': { en: 'Unsupported image format.', es: 'Formato de imagen no compatible.' },
    '已有三张图片正在读取，请稍后重试。': { en: 'Three images are already loading. Try again shortly.', es: 'Ya se están cargando tres imágenes. Inténtalo de nuevo en un momento.' },
    '点一下加载手机临时预览': { en: 'Tap to load this phone\'s temporary preview', es: 'Toca para cargar la vista temporal de este teléfono' },
    '临时图片无法显示，点这里重试': { en: 'Temporary image could not be displayed. Tap to retry.', es: 'No se pudo mostrar la imagen temporal. Toca para reintentar.' },
    '仅此手机临时预览；刷新、切换对话或缓存回收后不可用。': { en: 'Temporary preview on this phone only. Refreshing, changing conversations, or cache eviction removes it.', es: 'Vista temporal solo en este teléfono. Se elimina al actualizar, cambiar de conversación o liberar la caché.' },
    '这张图片没有可读取的电脑路径，当前手机也没有临时副本。': { en: 'This image has no readable computer path, and this phone has no temporary copy.', es: 'Esta imagen no tiene una ruta legible en el ordenador ni una copia temporal en este teléfono.' },
    '正在取图…': { en: 'Loading image…', es: 'Cargando imagen…' },
    '取不到这张图，点这里再试': {
      en: 'Could not fetch this image — tap here to retry',
      es: 'No se pudo obtener esta imagen; toca aquí para reintentar'
    },

    // ── 目标条（C26）──────────────────────────────────────────────────────
    // 用词**照电脑端的 goal 词典抄**（phase.active / action.pause / …），
    // 这样两边看到的是同一套说法。
    '目标': { en: 'Goal', es: 'Meta' },
    '进行中的目标': { en: 'Ongoing Goal', es: 'Meta en curso' },
    '已暂停的目标': { en: 'Paused Goal', es: 'Meta en pausa' },
    '受阻的目标': { en: 'Blocked Goal', es: 'Meta bloqueada' },
    '目标内容': { en: 'Goal objective', es: 'Contenido de la meta' },
    '保存目标': { en: 'Save goal', es: 'Guardar meta' },
    '取消编辑': { en: 'Cancel edit', es: 'Cancelar edición' },
    '暂停目标': { en: 'Pause goal', es: 'Pausar meta' },
    '恢复目标': { en: 'Resume goal', es: 'Reanudar meta' },
    '编辑目标': { en: 'Edit goal', es: 'Editar meta' },
    '目标显示在输入框上方那条里，点铅笔可以改。': {
      en: 'The goal is shown in the strip above the input — tap the pencil to edit it.',
      es: 'La meta se muestra en la barra sobre el campo de texto; toca el lápiz para editarla.'
    },
    '还没有设定目标。': { en: 'No goal has been set yet.', es: 'Todavía no hay ninguna meta.' },

    // ── 目标（C26）────────────────────────────────────────────────────────
    '目标 / 计划模式': { en: 'Goal / plan mode', es: 'Meta / modo plan' },
    '正在进行': { en: 'In progress', es: 'En curso' },
    '已暂停': { en: 'Paused', es: 'En pausa' },
    '受阻': { en: 'Blocked', es: 'Bloqueado' },
    '状态不明': { en: 'Unknown state', es: 'Estado desconocido' },
    '现在没有设定目标。': { en: 'No goal is set right now.', es: 'Ahora mismo no hay ninguna meta.' },
    '设定目标': { en: 'Set goal', es: 'Fijar meta' },
    '修改目标': { en: 'Edit goal', es: 'Editar meta' },
    '暂停': { en: 'Pause', es: 'Pausar' },
    '继续': { en: 'Resume', es: 'Reanudar' },
    '标记完成': { en: 'Mark complete', es: 'Marcar como completada' },
    '清除目标': { en: 'Clear goal', es: 'Borrar meta' },
    '目标不能是空的。': { en: 'The goal cannot be empty.', es: 'La meta no puede estar vacía.' },
    '目标操作失败。': { en: 'The goal operation failed.', es: 'La operación sobre la meta falló.' },
    '目标已保存。': { en: 'Goal saved.', es: 'Meta guardada.' },
    '目标状态暂时无法读取。': { en: 'The current goal is unavailable.', es: 'No se puede leer la meta actual.' },
    '上次读取的目标，当前状态未确认。': { en: 'Last retrieved goal; current state is unconfirmed.', es: 'Última meta leída; el estado actual no está confirmado.' },
    '目标请求已发送，当前结果未确认，请重新读取。': { en: 'Goal request sent; the result is unconfirmed. Read it again.', es: 'Solicitud enviada; el resultado no está confirmado. Vuelve a leerlo.' },
    '重试读取': { en: 'Retry reading', es: 'Reintentar lectura' },
    '重新读取目标': { en: 'Read goal again', es: 'Volver a leer la meta' },
    '修改结果未确认，文字已保留。请先重新读取目标。': { en: 'The edit is unconfirmed and your text is retained. Read the goal before saving again.', es: 'La edición no está confirmada y el texto se conserva. Lee la meta antes de volver a guardar.' },
    '已重新读取目标，请检查后保存。': { en: 'Goal read again. Review it before saving.', es: 'La meta se ha vuelto a leer. Revísala antes de guardar.' },
    '正在检查计划模式…': { en: 'Checking plan mode…', es: 'Comprobando el modo plan…' },
    '进入计划模式': { en: 'Enter plan mode', es: 'Entrar en modo plan' },
    '退出计划模式': { en: 'Exit plan mode', es: 'Salir del modo plan' },
    '计划模式已启用。': { en: 'Plan mode is on.', es: 'El modo plan está activado.' },
    '计划模式未启用。': { en: 'Plan mode is off.', es: 'El modo plan está desactivado.' },
    '正在进入计划模式，下一步骤生效。': { en: 'Entering plan mode; this takes effect at the next step.', es: 'Entrando en modo plan; tendrá efecto en el siguiente paso.' },
    '正在退出计划模式，下一步骤生效。': { en: 'Exiting plan mode; this takes effect at the next step.', es: 'Saliendo del modo plan; tendrá efecto en el siguiente paso.' },
    '此对话的工具配置不支持计划模式。': { en: 'This conversation’s tool setup does not support plan mode.', es: 'La configuración de esta conversación no admite el modo plan.' },
    '无法读取当前计划状态，请明确选择操作。': { en: 'Current plan state is unavailable. Choose the action explicitly.', es: 'No se puede leer el estado del plan. Elige una acción explícita.' },
    '计划模式切换失败。': { en: 'Could not change plan mode.', es: 'No se pudo cambiar el modo plan.' },
    '读不到目标：': { en: 'Could not read the goal: ', es: 'No se pudo leer la meta: ' },
    '受阻原因：': { en: 'Blocked because: ', es: 'Bloqueada porque: ' },
    '最多轮次：': { en: 'Max rounds: ', es: 'Rondas máximas: ' },
    '写一句话说明目标': { en: 'Describe the goal in one sentence', es: 'Describe la meta en una frase' },
    '进入 / 离开计划模式': { en: 'Enter / leave plan mode', es: 'Entrar / salir del modo plan' },

    // ── 排队消息（C12）────────────────────────────────────────────────────
    '排队中（会在这一轮结束后发出）': { en: 'Queued (sent after this turn)', es: 'En cola (se enviará tras este turno)' },
    '立即执行': { en: 'Run now', es: 'Ejecutar ya' },
    '修改': { en: 'Edit', es: 'Editar' },
    '删除': { en: 'Delete', es: 'Eliminar' },
    '保存': { en: 'Save', es: 'Guardar' },
    '这条排队消息已经不在队列里了。': { en: 'That queued message is no longer pending.', es: 'Ese mensaje ya no está en la cola.' },
    '这条排队消息不能改成空的。': { en: 'A queued message cannot be emptied.', es: 'Un mensaje en cola no puede quedar vacío.' },
    '排队消息改不了：当前这一轮不再接受插话。': { en: 'Cannot steer: the current turn no longer accepts it.', es: 'No se puede interrumpir: el turno actual ya no lo admite.' },

    // ── 错误 / 兜底 ────────────────────────────────────────────────────────
    '连接 DSH 失败。请确认电脑和隧道在线后重试。': { en: 'Could not connect to DSH. Check that the computer and tunnel are online, then retry.', es: 'No se pudo conectar con DSH. Comprueba que el ordenador y el túnel estén en línea y reintenta.' },
    '加载对话列表失败，请重连后重试。': { en: 'Could not load the conversation list. Reconnect and retry.', es: 'No se pudo cargar la lista de conversaciones. Reconecta y reintenta.' },
    '加载对话内容失败，请重连后重试。': { en: 'Could not load the conversation. Reconnect and retry.', es: 'No se pudo cargar la conversación. Reconecta y reintenta.' },
    '新建对话失败，请重试。': { en: 'Could not start a new conversation. Retry.', es: 'No se pudo crear la conversación. Reintenta.' },
    '发送失败，请重试。': { en: 'Sending failed. Retry.', es: 'No se pudo enviar. Reintenta.' },
    'DSH 请求失败，请重试。': { en: 'The DSH request failed. Retry.', es: 'La solicitud a DSH falló. Reintenta.' },
    '与电脑的连接已断开，请重连。': { en: 'The connection to the computer is down. Reconnect.', es: 'La conexión con el ordenador se perdió. Reconecta.' },
    '缺少加密连接密钥，请重新打开完整地址。': { en: 'Missing the encryption key. Reopen the full address.', es: 'Falta la clave de cifrado. Vuelve a abrir la dirección completa.' },
    '压缩上下文：正在压缩…': { en: 'Compacting context…', es: 'Compactando el contexto…' },
    '压缩上下文：完成': { en: 'Context compacted', es: 'Contexto compactado' },
    '压缩上下文失败。': { en: 'Context compaction failed.', es: 'No se pudo compactar el contexto.' },
    '电脑回应：': { en: 'Computer response:', es: 'Respuesta del ordenador:' },
    '压缩请求已发送，完成状态未确认，请在电脑端核对。': { en: 'Compaction request sent; completion is unconfirmed. Check the desktop.', es: 'Solicitud de compactación enviada; su finalización no está confirmada. Comprueba el escritorio.' },
    '选择这个对话的授权范围。只有电脑返回当前配置后，才会显示已确认。': { en: 'Choose the access scope for this conversation. It is confirmed only after the computer reports its current setting.', es: 'Elige el alcance de acceso de esta conversación. Solo se confirma cuando el ordenador comunica la configuración actual.' },
    '当前授权范围未确认。': { en: 'Current access scope is unconfirmed.', es: 'El alcance de acceso actual no está confirmado.' },
    '电脑当前授权范围：': { en: 'Current access scope on the computer:', es: 'Alcance de acceso actual en el ordenador:' },
    '已确认当前授权范围：': { en: 'Confirmed current access scope:', es: 'Alcance de acceso actual confirmado:' },
    '授权请求已发送，是否生效未确认，请在电脑端核对。': { en: 'Access request sent; its effect is unconfirmed. Check the desktop.', es: 'Solicitud de acceso enviada; su efecto no está confirmado. Comprueba el escritorio.' },
    '授权范围切换失败。': { en: 'Could not change the access scope.', es: 'No se pudo cambiar el alcance de acceso.' },
    '此版本未报告当前授权范围。': { en: 'This version did not report the current access scope.', es: 'Esta versión no comunicó el alcance de acceso actual.' },
    '连接安全': { en: 'Connection security', es: 'Seguridad de la conexión' },
    '加密待验证': { en: 'Encryption pending verification', es: 'Cifrado pendiente de verificación' },
    '加密未就绪': { en: 'Encryption unavailable', es: 'Cifrado no disponible' },
    '已验证内容加密通道和设备授权。被动中继只能转发密文，不能读取对话正文。': { en: 'The encrypted content channel and device authorization are verified. A passive relay forwards ciphertext without reading conversation text.', es: 'El canal de contenido cifrado y la autorización del dispositivo están verificados. Un intermediario pasivo transmite texto cifrado sin leer la conversación.' },
    '页面代码由电脑桥提供；请使用你信任的桥和完整连接地址。加密不代表可以信任被篡改的页面。': { en: 'The computer bridge serves the page code. Use a bridge you trust and its full connection link. Encryption does not make a tampered page trustworthy.', es: 'El puente del ordenador proporciona el código de la página. Usa un puente de confianza y su enlace completo. El cifrado no hace fiable una página alterada.' },
    '加密组件已就绪，正在等待内容连接和设备授权验证。请先检查电脑和连接地址是否在线。': { en: 'Encryption is ready, but the content connection and device authorization are not yet verified. Check that the computer and connection address are online.', es: 'El cifrado está listo, pero la conexión de contenido y la autorización del dispositivo aún no están verificadas. Comprueba que el ordenador y la dirección estén disponibles.' },
    '加密组件尚未就绪。请使用 HTTPS 完整地址，并更新或重新打开桥页面。不会改用明文发送。': { en: 'Encryption is unavailable. Use the full HTTPS link and update or reopen the bridge page. Sending will not fall back to plaintext.', es: 'El cifrado no está disponible. Usa el enlace HTTPS completo y actualiza o vuelve a abrir la página del puente. No se enviará texto sin cifrar.' },
    '已中断': { en: 'Interrupted', es: 'Interrumpido' },
    '准备中': { en: 'Preparing', es: 'Preparando' },
    '待发送': { en: 'Pending send', es: 'Pendiente de envío' },
    '移除附件': { en: 'Remove attachment', es: 'Quitar adjunto' },
    '正在读取电脑文件…': { en: 'Reading computer files…', es: 'Leyendo archivos del ordenador…' },
    '加载图片': { en: 'Load image', es: 'Cargar imagen' },
    '↓ 重试下载': { en: '↓ Retry download', es: '↓ Reintentar descarga' },
    '排队结果暂时无法确认，请重新读取。': { en: 'The queue result is unconfirmed. Read the queue again.', es: 'El resultado de la cola no está confirmado. Vuelve a leerla.' },
    '修改结果未确认，文字已保留。请先重新读取队列。': { en: 'The edit is unconfirmed and your text is retained. Read the queue before saving again.', es: 'La edición no está confirmada y el texto se conserva. Lee la cola antes de volver a guardar.' },
    '重新读取队列': { en: 'Read queue again', es: 'Volver a leer la cola' },
    '已重新读取队列，请检查后保存。': { en: 'Queue read again. Review it before saving.', es: 'La cola se ha vuelto a leer. Revísala antes de guardar.' },
    '压缩上下文：现在不能压缩（正在执行或已经在压缩）': { en: 'Cannot compact right now (a turn or a compaction is running)', es: 'Ahora no se puede compactar (hay un turno o una compactación en curso)' },
    '电脑上的这个 DSH 没有 /compact 命令。': { en: 'This DSH build has no /compact command.', es: 'Esta versión de DSH no tiene el comando /compact.' }
  });

  // ── agent preset（界面上的「模式」）的显示名与说明（C23）──────────────────
  //
  // ★ 为什么**单独一张表**、不走上面那套 t()：
  //   `agentPresets/list` **只回 id、不回 name** —— 实测返回是
  //       [{id:'standard', isDefault:true}, {id:'ptc'}, {id:'minimal'}, {id:'cordis'}]
  //   而 t() 那套的规矩是"中文原文当 key"，这里的 key 却是英文 id，
  //   塞进同一个字典就对不上了。
  //
  // ★ 下面的名字和说明**是从电脑端的词典里抄的，不是我编的**：
  //   电脑端有一套 PresetGuideDialog，key 分别是 preset*Name / guide*Intro。
  //   从 asar 里读出来的对应关系：
  //     presetStandardName → 「标准模式」，guideStandardIntro → 「新建任务时选择…」
  //     presetPtcName      → 「PTC 模式」
  //     presetMinimalName  → 「极简模式」
  //     presetCordisName   → 「创造模式」   ← 注意：id 叫 cordis，中文叫"创造模式"
  //   手机端原来直接把 id 显示出来（"standard / ptc / cordis"），既不是中文
  //   也不是人话 —— 这就是使用者说的「模式列表英文、缺说明」。
  //
  // ★ 不在表里的（自定义预设）**原样显示 id**，绝不瞎翻。
  var PRESETS = {
    standard: {
      zh: '标准模式', en: 'Standard mode', es: 'Modo estándar',
      hint: {
        zh: '新建任务时选择「标准模式」，说明要完成什么、相关文件在哪里，以及怎样判断任务完成。',
        en: 'Choose Standard mode when starting a new task. Describe what you want to accomplish, point to the relevant files, and explain how to check the result.',
        es: 'Elige el modo Estándar al empezar una tarea. Describe qué quieres conseguir, dónde están los archivos y cómo comprobar el resultado.'
      }
    },
    ptc: {
      zh: 'PTC 模式', en: 'PTC mode', es: 'Modo PTC',
      hint: {
        zh: '新建任务时选择「PTC 模式」，说明输入文件、处理规则和输出格式。代码由 Agent 编写。',
        en: 'Choose PTC mode when starting a new task. Specify the input files, processing rules, and output format. The agent writes the code.',
        es: 'Elige el modo PTC al empezar una tarea. Indica los archivos de entrada, las reglas de procesamiento y el formato de salida. El código lo escribe el agente.'
      }
    },
    minimal: {
      zh: '极简模式', en: 'Minimal mode', es: 'Modo mínimo',
      hint: {
        zh: '新建任务时选择「极简模式」。做对照测试时，保持模型、权限、任务输入和工作区起始状态一致。',
        en: 'Choose Minimal mode for a new task. For a comparison, hold the model, permissions, input, and starting workspace state constant across runs.',
        es: 'Elige el modo Mínimo al empezar una tarea. Para comparar, mantén constantes el modelo, los permisos, la entrada y el estado inicial del espacio de trabajo.'
      }
    },
    cordis: {
      zh: '创造模式', en: 'Creator mode', es: 'Modo creador',
      hint: {
        zh: '新建任务时选择「创造模式」，说明希望增加什么能力、从哪里使用，以及怎样验证效果。',
        en: 'Choose Creator mode for a new task. Describe the capability you want, where it should appear, and how you will verify it.',
        es: 'Elige el modo Creador al empezar una tarea. Describe la capacidad que quieres, dónde debe aparecer y cómo la verificarás.'
      }
    }
  };

  var api = (typeof window !== 'undefined' ? window : globalThis);
  api.DshLitePresets = PRESETS;
})(typeof window !== 'undefined' ? window : globalThis);
