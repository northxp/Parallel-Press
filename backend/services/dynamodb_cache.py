import os
import time
import boto3
from botocore.exceptions import ClientError
from dotenv import load_dotenv

load_dotenv()

endpoint_url = os.getenv("DYNAMODB_ENDPOINT", None)
region = os.getenv("AWS_REGION", "ap-southeast-2") 

# Use local credentials ONLY if running locally with DynamoDB Local
if endpoint_url:
    dynamodb = boto3.resource(
        'dynamodb',
        endpoint_url=endpoint_url,
        region_name=region,
        aws_access_key_id="local",
        aws_secret_access_key="local"
    )
else:
    # In Lambda, boto3 automatically inherits the IAM role permissions
    dynamodb = boto3.resource('dynamodb', region_name=region)

TABLE_NAME = "ParallelPressCache"
CACHE_TTL_SECONDS = 1800

def get_table():
    try:
        table = dynamodb.create_table(
            TableName=TABLE_NAME,
            KeySchema=[{'AttributeName': 'cache_key', 'KeyType': 'HASH'}],
            AttributeDefinitions=[{'AttributeName': 'cache_key', 'AttributeType': 'S'}],
            BillingMode='PAY_PER_REQUEST'
        )
        table.wait_until_exists()
        print(f"✅ Table {TABLE_NAME} created successfully.")
    except ClientError as e:
        if e.response['Error']['Code'] == 'ResourceInUseException':
            pass
        else:
            print(f"Error creating table: {e}")
    return dynamodb.Table(TABLE_NAME)

table = get_table()

def get_cached_clusters():
    """Retrieve cached clusters and their age."""
    try:
        response = table.get_item(Key={'cache_key': 'latest_clusters'})
        item = response.get('Item')
        
        if item:
            last_updated = float(item['last_updated'])
            age_seconds = time.time() - last_updated
            return item['clusters'], age_seconds
        return None, 0
    except Exception as e:
        print(f"DynamoDB Read Error: {e}")
        return None, 0

def save_clusters_to_cache(clusters):
    try:
        table.put_item(
            Item={
                'cache_key': 'latest_clusters',
                'last_updated': int(time.time()),
                'clusters': clusters
            }
        )
        print("💾 Clusters saved to DynamoDB.")
    except Exception as e:
        print(f"DynamoDB Write Error: {e}")