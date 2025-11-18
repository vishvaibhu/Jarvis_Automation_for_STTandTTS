from setuptools import setup, find_packages

setup(
    name='Speech-to-Text',
    version='0.1',
    author="Vishal Chandrabhan Bolke",
    author_email="abc@gmail",
    discription='this is stt file ')

packages = find_packages(),
install_requirements = [
    "selenium",
    "webdrive_manager"
]