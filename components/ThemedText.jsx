import { Text, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'

const ThemedText = ({ style, title = false, ...props }) => {
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? Colors.dark.text : Colors.light.text

  return (
    <Text style={[{ color: textColor }, style] } {...props} />
  )
}

export default ThemedText