import type { Register } from 'claude-code'

const GREETING = 'Salom, Nozim'

export const register: Register = on => {
  // A row above the prompt, on every surface (desktop, mobile, VS Code, terminal).
  on('ui.render', { component: 'AbovePrompt' }, ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text bold color="#D97757">✻ {GREETING}</Text>
      </Box>
    )
  })

  // In the terminal: keep the welcome logo and put the greeting under it.
  on('ui.render', { component: 'Welcome' }, async ($, e, next) => {
    const { Box, Text } = $.ui.resolve(e)
    const logo = await next(e)

    return (
      <Box flexDirection="column">
        {logo}
        <Text bold color="#D97757"> {GREETING}</Text>
      </Box>
    )
  })
}
