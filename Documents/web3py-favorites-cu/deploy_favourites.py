from vyper import compile_code
from web3 import Web3, EthereumTesterProvider


PRIAVATE_KEY = 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
def main():
    print("Hello from deploy_favourites.py!")
    print("Deploying Favourites contract...")
    # Here you would add the code to deploy your contract

    with open("favourittes.vy", "r") as file:
        favourites_code = file.read()
        print("Contract code loaded:")
        # print(favourites_code)
        compilation_details = compile_code(favourites_code, output_formats=['abi', 'bytecode'])
        print(compilation_details)

    w3 = Web3(Web3.HTTPProvider("http://127.0.0.1:8545"))

    favourites_contract = w3.eth.contract(abi=compilation_details['abi'], bytecode=compilation_details['bytecode'])
    # Further deployment steps would go here

    # 'gasPrice': w3.to_wei('50', 'gwei')
    # BUILDING THE TRANSACTION
    print("Building our Transaction...")
    transaction = favourites_contract.constructor().build_transaction({
        'from': w3.eth.accounts[0],
        'nonce': w3.eth.get_transaction_count(w3.eth.accounts[0]),
        'gas': 2000000,
        'gasPrice': w3.eth.gas_price
    })
    
    #SINGNING THE TRANSACTION
    signed_txn = w3.eth.account.sign_transaction(transaction, private_key=PRIAVATE_KEY)
   
   
    breakpoint()
    # print(transaction)
    # For example, to deploy the contract:
    # tx_hash = favourites_contract.deploy()
    # w3.eth.waitForTransactionReceipt(tx_hash)

if __name__ == "__main__":
    main()