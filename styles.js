import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#364049ff',
		alignItems: 'center',
		justifyContent: 'center',
		padding: 16,
	},
	title: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#647e27ff',
		marginBottom: 16,
	},
	button: {
		backgroundColor: '#227979ff',
        padding: 10,
        width: '80%',
		color: '#544d5fff',
	},
	input: {
		width: '80%',
		padding: 10,
		marginVertical: 8,
		borderColor: '#4f3280ff',
		backgroundColor: '#33345271',
		borderWidth: 1,
		borderRadius: 8,
		fontSize: 16,
		color: '#8e9399ff',
	},
	list_user:{
		padding: 10,
		marginVertical: 8,
		borderColor: '#a15c5cff',
		backgroundColor: '#2b303071',
		borderWidth: 1,
		borderRadius: 8,
		fontSize: 16,
		color: '#773333ff',
	},
	userCard: {
		backgroundColor: '#ffffff',
		margin: 8,
		padding: 16,
		borderRadius: 12,
		shadowColor: '#18259bff',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 3.84,
		elevation: 5,
		borderWidth: 1,
		borderColor: '#e0e0e0',
	},
	userInfo: {
		fontSize: 16,
		marginBottom: 6,
		color: '#4d2929ff',
	},
	userLabel: {
		fontWeight: 'bold',
		color: '#641b1bff',
	},
	flatListContainer: {
		flex: 1,
		width: '100%',
		paddingHorizontal: 8,
	}
});

export default styles;